# app/health/response.py
from enum import Enum
from dataclasses import dataclass, field
from typing import Dict, Any, Optional


class ServiceStatus(str, Enum):
    HEALTHY = "healthy"
    DEGRADED = "degraded"
    UNHEALTHY = "unhealthy"


@dataclass
class ComponentHealth:
    status: ServiceStatus
    message: Optional[str] = None
    details: Optional[Dict[str, Any]] = None
    duration_ms: Optional[float] = None

    def to_dict(self) -> Dict[str, Any]:
        result = {
            "status": self.status.value,
        }
        if self.message:
            result["message"] = self.message
        if self.details:
            result["details"] = self.details
        if self.duration_ms is not None:
            result["duration_ms"] = self.duration_ms
        return result


@dataclass
class HealthResponse:
    status: ServiceStatus
    components: Dict[str, ComponentHealth]
    timestamp: str
    response_time_ms: Optional[float] = None
    version: Optional[str] = None

    def to_dict(self) -> Dict[str, Any]:
        result = {
            "status": self.status.value,
            "components": {name: comp.to_dict() for name, comp in self.components.items()},
            "timestamp": self.timestamp,
        }
        if self.response_time_ms is not None:
            result["response_time_ms"] = self.response_time_ms
        if self.version:
            result["version"] = self.version
        return result

    def to_json(self) -> str:
        import json
        return json.dumps(self.to_dict(), indent=2)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "HealthResponse":
        components = {}
        for name, comp_data in data.get("components", {}).items():
            components[name] = ComponentHealth(
                status=ServiceStatus(comp_data["status"]),
                message=comp_data.get("message"),
                details=comp_data.get("details"),
                duration_ms=comp_data.get("duration_ms"),
            )
        
        return cls(
            status=ServiceStatus(data["status"]),
            components=components,
            timestamp=data["timestamp"],
            response_time_ms=data.get("response_time_ms"),
            version=data.get("version"),
        )