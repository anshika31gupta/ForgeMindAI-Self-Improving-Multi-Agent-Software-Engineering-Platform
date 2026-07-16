# app/orchestrator/response.py
from dataclasses import dataclass, field
from datetime import datetime
from typing import Optional, Dict, Any, List
from uuid import UUID


@dataclass
class OrchestratorResponse:
    run_id: UUID
    status: str
    result: Optional[Dict[str, Any]] = None
    error: Optional[str] = None
    tasks: Dict[str, Dict[str, Any]] = field(default_factory=dict)
    agents: Dict[str, Dict[str, Any]] = field(default_factory=dict)
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    duration_ms: Optional[float] = None
    metadata: Dict[str, Any] = field(default_factory=dict)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "run_id": str(self.run_id),
            "status": self.status,
            "result": self.result,
            "error": self.error,
            "tasks": self.tasks,
            "agents": self.agents,
            "start_time": self.start_time.isoformat() if self.start_time else None,
            "end_time": self.end_time.isoformat() if self.end_time else None,
            "duration_ms": self.duration_ms,
            "metadata": self.metadata,
        }

    @classmethod
    def from_state(cls, state) -> "OrchestratorResponse":
        duration = None
        if state.start_time and state.end_time:
            duration = (state.end_time - state.start_time).total_seconds() * 1000
        
        tasks = {}
        for task_id, task in state.tasks.items():
            tasks[str(task_id)] = task.to_dict()
        
        agents = {}
        for name, agent in state.agents.items():
            agents[name] = agent.to_dict()
        
        return cls(
            run_id=state.run_id,
            status=state.status,
            error=state.error,
            tasks=tasks,
            agents=agents,
            start_time=state.start_time,
            end_time=state.end_time,
            duration_ms=duration,
            metadata=state.metadata,
        )