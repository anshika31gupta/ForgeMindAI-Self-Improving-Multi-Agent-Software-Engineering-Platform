# app/orchestrator/state.py
from enum import Enum
from dataclasses import dataclass, field
from datetime import datetime
from typing import Optional, Dict, Any, List, Set
from uuid import UUID, uuid4


class AgentStatus(str, Enum):
    IDLE = "idle"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"
    RETRYING = "retrying"


class TaskStatus(str, Enum):
    PENDING = "pending"
    QUEUED = "queued"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"
    RETRYING = "retrying"


@dataclass
class AgentTask:
    id: UUID = field(default_factory=uuid4)
    agent_name: str
    input_data: Dict[str, Any]
    status: TaskStatus = TaskStatus.PENDING
    result: Optional[Dict[str, Any]] = None
    error: Optional[str] = None
    retry_count: int = 0
    max_retries: int = 3
    created_at: datetime = field(default_factory=datetime.utcnow)
    updated_at: datetime = field(default_factory=datetime.utcnow)
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    parent_task_id: Optional[UUID] = None
    dependencies: Set[UUID] = field(default_factory=set)
    metadata: Dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": str(self.id),
            "agent_name": self.agent_name,
            "input_data": self.input_data,
            "status": self.status.value,
            "result": self.result,
            "error": self.error,
            "retry_count": self.retry_count,
            "max_retries": self.max_retries,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat(),
            "started_at": self.started_at.isoformat() if self.started_at else None,
            "completed_at": self.completed_at.isoformat() if self.completed_at else None,
            "parent_task_id": str(self.parent_task_id) if self.parent_task_id else None,
            "dependencies": [str(dep) for dep in self.dependencies],
            "metadata": self.metadata,
        }


@dataclass
class AgentState:
    name: str
    status: AgentStatus = AgentStatus.IDLE
    current_task: Optional[UUID] = None
    completed_tasks: List[UUID] = field(default_factory=list)
    failed_tasks: List[UUID] = field(default_factory=list)
    last_heartbeat: datetime = field(default_factory=datetime.utcnow)
    metrics: Dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "name": self.name,
            "status": self.status.value,
            "current_task": str(self.current_task) if self.current_task else None,
            "completed_tasks": [str(t) for t in self.completed_tasks],
            "failed_tasks": [str(t) for t in self.failed_tasks],
            "last_heartbeat": self.last_heartbeat.isoformat(),
            "metrics": self.metrics,
        }


@dataclass
class OrchestratorState:
    run_id: UUID = field(default_factory=uuid4)
    tasks: Dict[UUID, AgentTask] = field(default_factory=dict)
    agents: Dict[str, AgentState] = field(default_factory=dict)
    task_queue: List[UUID] = field(default_factory=list)
    running_tasks: Set[UUID] = field(default_factory=set)
    completed_tasks: Set[UUID] = field(default_factory=set)
    failed_tasks: Set[UUID] = field(default_factory=set)
    cancelled_tasks: Set[UUID] = field(default_factory=set)
    start_time: datetime = field(default_factory=datetime.utcnow)
    end_time: Optional[datetime] = None
    status: str = "initialized"
    error: Optional[str] = None
    metadata: Dict[str, Any] = field(default_factory=dict)
    cancellation_requested: bool = False

    def to_dict(self) -> Dict[str, Any]:
        return {
            "run_id": str(self.run_id),
            "tasks": {str(k): v.to_dict() for k, v in self.tasks.items()},
            "agents": {k: v.to_dict() for k, v in self.agents.items()},
            "task_queue": [str(t) for t in self.task_queue],
            "running_tasks": [str(t) for t in self.running_tasks],
            "completed_tasks": [str(t) for t in self.completed_tasks],
            "failed_tasks": [str(t) for t in self.failed_tasks],
            "cancelled_tasks": [str(t) for t in self.cancelled_tasks],
            "start_time": self.start_time.isoformat(),
            "end_time": self.end_time.isoformat() if self.end_time else None,
            "status": self.status,
            "error": self.error,
            "metadata": self.metadata,
            "cancellation_requested": self.cancellation_requested,
        }