# app/orchestrator/orchestrator.py
from typing import Optional, Dict, Any, AsyncIterator, Callable, Awaitable
from uuid import UUID
import asyncio
from datetime import datetime

from .state import OrchestratorState
from .agent_router import AgentRouter
from .pipeline import Pipeline
from .events import EventBus, Event, EventType
from .response import OrchestratorResponse


class Orchestrator:
    def __init__(
        self,
        agent_router: Optional[AgentRouter] = None,
        event_bus: Optional[EventBus] = None,
        max_concurrent_tasks: int = 3,
    ):
        self.agent_router = agent_router or AgentRouter()
        self.event_bus = event_bus or EventBus()
        self.max_concurrent_tasks = max_concurrent_tasks
        self._current_pipeline: Optional[Pipeline] = None
        self._current_state: Optional[OrchestratorState] = None
        self._running = False

    async def execute(
        self,
        input_data: Dict[str, Any],
        stream: bool = False,
        progress_callback: Optional[Callable[[Dict[str, Any]], Awaitable[None]]] = None,
    ) -> OrchestratorResponse:
        if self._running:
            raise RuntimeError("Orchestrator is already running")
        
        self._running = True
        
        try:
            state = OrchestratorState()
            state.status = "running"
            self._current_state = state
            
            await self.event_bus.publish(
                Event(
                    type=EventType.ORCHESTRATOR_STARTED,
                    data={"run_id": str(state.run_id), "input": input_data},
                    source="orchestrator",
                )
            )
            
            pipeline = Pipeline(
                self.agent_router,
                self.event_bus,
                self.max_concurrent_tasks,
            )
            
            if progress_callback:
                pipeline.add_progress_callback(progress_callback)
            
            self._current_pipeline = pipeline
            
            final_state = await pipeline.execute(input_data, state)
            self._current_state = final_state
            
            response = OrchestratorResponse.from_state(final_state)
            response.result = await self._compile_results(final_state)
            
            await self.event_bus.publish(
                Event(
                    type=EventType.ORCHESTRATOR_COMPLETED,
                    data=response.to_dict(),
                    source="orchestrator",
                )
            )
            
            return response
            
        except asyncio.CancelledError:
            await self.event_bus.publish(
                Event(
                    type=EventType.ORCHESTRATOR_CANCELLED,
                    data={"run_id": str(self._current_state.run_id) if self._current_state else None},
                    source="orchestrator",
                )
            )
            raise
            
        except Exception as e:
            if self._current_state:
                self._current_state.status = "failed"
                self._current_state.error = str(e)
            
            await self.event_bus.publish(
                Event(
                    type=EventType.ORCHESTRATOR_FAILED,
                    data={"run_id": str(self._current_state.run_id) if self._current_state else None, "error": str(e)},
                    source="orchestrator",
                )
            )
            raise
            
        finally:
            self._running = False
            self._current_pipeline = None

    async def _compile_results(self, state: OrchestratorState) -> Dict[str, Any]:
        results = {}
        for task_id, task in state.tasks.items():
            if task.status.value in ["completed", "failed"]:
                results[task.agent_name] = {
                    "status": task.status.value,
                    "result": task.result,
                    "error": task.error,
                }
        return results

    async def stream(
        self,
        input_data: Dict[str, Any],
    ) -> AsyncIterator[Dict[str, Any]]:
        queue = asyncio.Queue()
        
        async def progress_callback(data: Dict[str, Any]) -> None:
            await queue.put(data)
        
        def done_callback(future: asyncio.Future) -> None:
            if future.exception():
                queue.put_nowait({"type": "error", "error": str(future.exception())})
            queue.put_nowait({"type": "done"})
        
        future = asyncio.create_task(
            self.execute(input_data, stream=True, progress_callback=progress_callback)
        )
        future.add_done_callback(done_callback)
        
        try:
            while True:
                data = await queue.get()
                if data.get("type") == "done":
                    break
                if data.get("type") == "error":
                    raise RuntimeError(data["error"])
                yield data
        finally:
            if not future.done():
                future.cancel()
                await asyncio.sleep(0.1)

    async def cancel(self) -> None:
        if self._current_pipeline:
            await self._current_pipeline.cancel()
        
        if self._current_state:
            self._current_state.status = "cancelled"
            self._current_state.cancellation_requested = True
            self._current_state.end_time = datetime.utcnow()

    async def get_status(self, run_id: Optional[UUID] = None) -> Dict[str, Any]:
        if self._current_state and (run_id is None or self._current_state.run_id == run_id):
            return self._current_state.to_dict()
        
        return {"status": "not_found"}

    def is_running(self) -> bool:
        return self._running

    def get_event_bus(self) -> EventBus:
        return self.event_bus

    def get_agent_router(self) -> AgentRouter:
        return self.agent_router