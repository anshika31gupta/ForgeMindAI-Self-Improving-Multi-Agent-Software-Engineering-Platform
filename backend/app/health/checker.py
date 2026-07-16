# app/health/checker.py
import asyncio
import time
from typing import Dict, Any, List, Optional, Type
from datetime import datetime
import psutil

from .response import HealthResponse, ServiceStatus, ComponentHealth
from .database import DatabaseHealthCheck
from .redis import RedisHealthCheck
from .system import SystemHealthCheck


class HealthChecker:
    def __init__(self):
        self._checks: Dict[str, Any] = {}
        self._register_default_checks()

    def _register_default_checks(self) -> None:
        self.register_check("system", SystemHealthCheck())
        self.register_check("database", DatabaseHealthCheck())
        self.register_check("redis", RedisHealthCheck())

    def register_check(self, name: str, check_instance: Any) -> None:
        self._checks[name] = check_instance

    def remove_check(self, name: str) -> None:
        if name in self._checks:
            del self._checks[name]

    async def check_all(self) -> HealthResponse:
        components: Dict[str, ComponentHealth] = {}
        overall_status = ServiceStatus.HEALTHY
        start_time = time.time()

        tasks = []
        for name, check in self._checks.items():
            tasks.append(self._run_check(name, check))

        results = await asyncio.gather(*tasks, return_exceptions=True)

        for result in results:
            if isinstance(result, Exception):
                components["error"] = ComponentHealth(
                    status=ServiceStatus.UNHEALTHY,
                    message=f"Health check failed: {str(result)}",
                    details={"error": str(result)},
                )
                overall_status = ServiceStatus.UNHEALTHY
            else:
                name, component = result
                components[name] = component
                if component.status == ServiceStatus.UNHEALTHY:
                    overall_status = ServiceStatus.UNHEALTHY
                elif component.status == ServiceStatus.DEGRADED and overall_status == ServiceStatus.HEALTHY:
                    overall_status = ServiceStatus.DEGRADED

        response_time = (time.time() - start_time) * 1000

        return HealthResponse(
            status=overall_status,
            components=components,
            timestamp=datetime.utcnow().isoformat(),
            response_time_ms=round(response_time, 2),
        )

    async def _run_check(self, name: str, check: Any) -> tuple:
        start_time = time.time()
        try:
            result = await check.check()
            duration = (time.time() - start_time) * 1000
            
            if isinstance(result, ComponentHealth):
                result.duration_ms = round(duration, 2)
                return name, result
            else:
                return name, ComponentHealth(
                    status=ServiceStatus.HEALTHY if result else ServiceStatus.UNHEALTHY,
                    duration_ms=round(duration, 2),
                )
        except Exception as e:
            duration = (time.time() - start_time) * 1000
            return name, ComponentHealth(
                status=ServiceStatus.UNHEALTHY,
                message=str(e),
                details={"error": str(e)},
                duration_ms=round(duration, 2),
            )

    async def check_component(self, name: str) -> Optional[ComponentHealth]:
        if name not in self._checks:
            return None
        
        _, result = await self._run_check(name, self._checks[name])
        return result

    def get_checks(self) -> List[str]:
        return list(self._checks.keys())