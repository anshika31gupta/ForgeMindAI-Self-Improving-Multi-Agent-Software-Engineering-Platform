# app/orchestrator/events.py
from enum import Enum
from dataclasses import dataclass, field
from datetime import datetime
from typing import Any, Dict, Optional, Callable, Awaitable, List
from uuid import UUID, uuid4
import asyncio


class EventType(str, Enum):
    TASK_CREATED = "task.created"
    TASK_QUEUED = "task.queued"
    TASK_STARTED = "task.started"
    TASK_COMPLETED = "task.completed"
    TASK_FAILED = "task.failed"
    TASK_RETRYING = "task.retrying"
    TASK_CANCELLED = "task.cancelled"
    TASK_DEPENDENCY_MET = "task.dependency_met"
    
    AGENT_REGISTERED = "agent.registered"
    AGENT_STARTED = "agent.started"
    AGENT_COMPLETED = "agent.completed"
    AGENT_FAILED = "agent.failed"
    
    PIPELINE_STARTED = "pipeline.started"
    PIPELINE_PROGRESS = "pipeline.progress"
    PIPELINE_COMPLETED = "pipeline.completed"
    PIPELINE_FAILED = "pipeline.failed"
    PIPELINE_CANCELLED = "pipeline.cancelled"
    
    ORCHESTRATOR_STARTED = "orchestrator.started"
    ORCHESTRATOR_COMPLETED = "orchestrator.completed"
    ORCHESTRATOR_FAILED = "orchestrator.failed"
    ORCHESTRATOR_CANCELLED = "orchestrator.cancelled"


@dataclass
class Event:
    id: UUID = field(default_factory=uuid4)
    type: EventType = EventType.TASK_CREATED
    data: Dict[str, Any] = field(default_factory=dict)
    timestamp: datetime = field(default_factory=datetime.utcnow)
    source: Optional[str] = None
    correlation_id: Optional[str] = None

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": str(self.id),
            "type": self.type.value,
            "data": self.data,
            "timestamp": self.timestamp.isoformat(),
            "source": self.source,
            "correlation_id": self.correlation_id,
        }


class EventBus:
    def __init__(self):
        self._subscribers: Dict[EventType, List[Callable[[Event], Awaitable[None]]]] = {}
        self._wildcard_subscribers: List[Callable[[Event], Awaitable[None]]] = []
        self._event_history: List[Event] = []
        self._max_history: int = 1000

    def subscribe(
        self, 
        event_type: EventType, 
        callback: Callable[[Event], Awaitable[None]]
    ) -> None:
        if event_type not in self._subscribers:
            self._subscribers[event_type] = []
        self._subscribers[event_type].append(callback)

    def subscribe_all(
        self, 
        callback: Callable[[Event], Awaitable[None]]
    ) -> None:
        self._wildcard_subscribers.append(callback)

    def unsubscribe(
        self, 
        event_type: EventType, 
        callback: Callable[[Event], Awaitable[None]]
    ) -> None:
        if event_type in self._subscribers:
            self._subscribers[event_type].remove(callback)

    async def publish(self, event: Event) -> None:
        self._event_history.append(event)
        if len(self._event_history) > self._max_history:
            self._event_history.pop(0)

        tasks = []
        
        if event.type in self._subscribers:
            for callback in self._subscribers[event.type]:
                tasks.append(asyncio.create_task(self._safe_callback(callback, event)))
        
        for callback in self._wildcard_subscribers:
            tasks.append(asyncio.create_task(self._safe_callback(callback, event)))
        
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)

    async def _safe_callback(
        self, 
        callback: Callable[[Event], Awaitable[None]], 
        event: Event
    ) -> None:
        try:
            await callback(event)
        except Exception as e:
            pass

    def get_history(
        self, 
        event_type: Optional[EventType] = None,
        limit: Optional[int] = None
    ) -> List[Event]:
        events = self._event_history
        if event_type:
            events = [e for e in events if e.type == event_type]
        if limit:
            events = events[-limit:]
        return events

    def clear_history(self) -> None:
        self._event_history.clear()