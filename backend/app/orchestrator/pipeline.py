# app/orchestrator/pipeline.py
from typing import Dict, Any, Optional, List, Callable, Awaitable
from uuid import UUID
import asyncio
from datetime import datetime

from .state import OrchestratorState, AgentTask, TaskStatus, AgentStatus
from .events import EventBus, Event, EventType
from .agent_router import AgentRouter
from .response import OrchestratorResponse


class Pipeline:
    def __init__(
        self,
        agent_router: AgentRouter,
        event_bus: EventBus,
        max_concurrent_tasks: int = 3,
    ):
        self.agent_router = agent_router
        self.event_bus = event_bus
        self.max_concurrent_tasks = max_concurrent_tasks
        self._state: Optional[OrchestratorState] = None
        self._semaphore = asyncio.Semaphore(max_concurrent_tasks)
        self._progress_callbacks: List[Callable[[Dict[str, Any]], Awaitable[None]]] = []

    def add_progress_callback(
        self, 
        callback: Callable[[Dict[str, Any]], Awaitable[None]]
    ) -> None:
        self._progress_callbacks.append(callback)

    async def execute(
        self,
        initial_input: Dict[str, Any],
        state: Optional[OrchestratorState] = None,
    ) -> OrchestratorState:
        self._state = state or OrchestratorState()
        self._state.status = "running"
        
        await self._publish_event(EventType.PIPELINE_STARTED, {
            "input": initial_input,
            "run_id": str(self._state.run_id),
        })

        try:
            result = await self._run_pipeline(initial_input)
            self._state.status = "completed"
            self._state.end_time = datetime.utcnow()
            
            await self._publish_event(EventType.PIPELINE_COMPLETED, {
                "run_id": str(self._state.run_id),
                "result": result,
            })
            
            return self._state
            
        except asyncio.CancelledError:
            self._state.status = "cancelled"
            self._state.end_time = datetime.utcnow()
            
            await self._publish_event(EventType.PIPELINE_CANCELLED, {
                "run_id": str(self._state.run_id),
            })
            raise
            
        except Exception as e:
            self._state.status = "failed"
            self._state.error = str(e)
            self._state.end_time = datetime.utcnow()
            
            await self._publish_event(EventType.PIPELINE_FAILED, {
                "run_id": str(self._state.run_id),
                "error": str(e),
            })
            raise

    async def _run_pipeline(self, initial_input: Dict[str, Any]) -> Dict[str, Any]:
        plan_task = await self._create_task(
            "planner",
            {"request": initial_input, "context": {}},
        )
        
        self._state.task_queue.append(plan_task.id)
        
        plan_result = await self._execute_task_with_retry(plan_task)
        
        if not plan_result or "plan" not in plan_result:
            raise ValueError("Planner failed to generate valid plan")

        tasks = []
        for step in plan_result["plan"]:
            agent_name = step.get("agent")
            if agent_name:
                task = await self._create_task(
                    agent_name,
                    {
                        "step": step,
                        "context": plan_result.get("context", {}),
                        "original_request": plan_result.get("original_request", {}),
                    },
                    parent_task_id=plan_task.id,
                )
                tasks.append(task)
                self._state.task_queue.append(task.id)

        results = await self._execute_tasks_parallel(tasks)
        
        return {
            "plan": plan_result,
            "results": results,
            "run_id": str(self._state.run_id),
        }

    async def _create_task(
        self,
        agent_name: str,
        input_data: Dict[str, Any],
        parent_task_id: Optional[UUID] = None,
    ) -> AgentTask:
        task = AgentTask(
            agent_name=agent_name,
            input_data=input_data,
            parent_task_id=parent_task_id,
        )
        
        self._state.tasks[task.id] = task
        
        await self._publish_event(EventType.TASK_CREATED, {
            "task_id": str(task.id),
            "agent_name": agent_name,
            "parent_task_id": str(parent_task_id) if parent_task_id else None,
        })
        
        return task

    async def _execute_task_with_retry(self, task: AgentTask) -> Optional[Dict[str, Any]]:
        while task.retry_count <= task.max_retries:
            try:
                if self._state.cancellation_requested:
                    task.status = TaskStatus.CANCELLED
                    await self._publish_event(EventType.TASK_CANCELLED, {
                        "task_id": str(task.id),
                        "agent_name": task.agent_name,
                    })
                    return None

                result = await self._execute_task(task)
                return result
                
            except Exception as e:
                task.retry_count += 1
                task.error = str(e)
                
                if task.retry_count <= task.max_retries:
                    task.status = TaskStatus.RETRYING
                    await self._publish_event(EventType.TASK_RETRYING, {
                        "task_id": str(task.id),
                        "agent_name": task.agent_name,
                        "retry_count": task.retry_count,
                        "max_retries": task.max_retries,
                        "error": str(e),
                    })
                    await asyncio.sleep(2 ** task.retry_count)
                else:
                    task.status = TaskStatus.FAILED
                    await self._publish_event(EventType.TASK_FAILED, {
                        "task_id": str(task.id),
                        "agent_name": task.agent_name,
                        "error": str(e),
                        "retry_count": task.retry_count,
                    })
                    raise

        return None

    async def _execute_task(self, task: AgentTask) -> Dict[str, Any]:
        task.status = TaskStatus.RUNNING
        task.started_at = datetime.utcnow()
        self._state.running_tasks.add(task.id)
        
        await self._publish_event(EventType.TASK_STARTED, {
            "task_id": str(task.id),
            "agent_name": task.agent_name,
        })

        try:
            result = await self.agent_router.route_task(
                task.agent_name,
                task.input_data,
            )
            
            task.status = TaskStatus.COMPLETED
            task.result = result
            task.completed_at = datetime.utcnow()
            self._state.running_tasks.remove(task.id)
            self._state.completed_tasks.add(task.id)
            
            await self._publish_event(EventType.TASK_COMPLETED, {
                "task_id": str(task.id),
                "agent_name": task.agent_name,
                "result": result,
            })
            
            await self._notify_progress({
                "task_id": str(task.id),
                "agent_name": task.agent_name,
                "status": "completed",
                "result": result,
            })
            
            return result
            
        except Exception as e:
            self._state.running_tasks.remove(task.id)
            self._state.failed_tasks.add(task.id)
            raise

    async def _execute_tasks_parallel(
        self,
        tasks: List[AgentTask],
    ) -> Dict[str, Dict[str, Any]]:
        results = {}
        
        async def execute_with_semaphore(task: AgentTask):
            async with self._semaphore:
                result = await self._execute_task_with_retry(task)
                return task.agent_name, result

        coroutines = [execute_with_semaphore(task) for task in tasks]
        task_results = await asyncio.gather(*coroutines, return_exceptions=True)
        
        for result in task_results:
            if isinstance(result, Exception):
                raise result
            name, data = result
            if data is not None:
                results[name] = data
        
        return results

    async def cancel(self) -> None:
        if self._state:
            self._state.cancellation_requested = True
            for task_id in list(self._state.running_tasks):
                task = self._state.tasks.get(task_id)
                if task:
                    task.status = TaskStatus.CANCELLED
                    await self.agent_router.cancel_agent(task.agent_name)
                    await self._publish_event(EventType.TASK_CANCELLED, {
                        "task_id": str(task_id),
                        "agent_name": task.agent_name,
                    })

    async def _publish_event(self, event_type: EventType, data: Dict[str, Any]) -> None:
        await self.event_bus.publish(
            Event(
                type=event_type,
                data=data,
                source="pipeline",
            )
        )

    async def _notify_progress(self, data: Dict[str, Any]) -> None:
        for callback in self._progress_callbacks:
            try:
                await callback(data)
            except Exception:
                pass