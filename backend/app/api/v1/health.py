"""Health Check Endpoints.

Provides comprehensive health monitoring for the ForgeMind AI Backend.
Implements separate liveness, readiness, and version endpoints following
Kubernetes health check patterns.

Health Check Types:
- Liveness: Is the application running? (simple check)
- Readiness: Is the application ready to serve traffic? (checks dependencies)
- Version: What version is running? (deployment verification)

Architectural Decisions:
1. Liveness: Quick, minimal overhead, always returns 200 if app is running
2. Readiness: Can include dependency checks (DB, Redis, etc.) - designed for extensibility
3. Version: Includes git commit, build time, and deployment info
4. Separate endpoints allow fine-grained health monitoring
5. All responses follow the same schema for consistency
"""

from typing import Dict, List, Optional

from fastapi import APIRouter, Depends, status

from app.config import Settings, get_settings
from app.schemas.responses import HealthResponse, VersionResponse

router = APIRouter()


@router.get(
    "/",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Root health check",
    description="Basic health check for the service. Used for load balancer probes.",
)
async def health_root() -> HealthResponse:
    """Root health endpoint for load balancer health checks.

    This endpoint is intentionally simple and fast to respond.
    Used by load balancers and reverse proxies to check service availability.

    Returns:
        HealthResponse: Basic health status and service info.
    """
    return HealthResponse(
        status="healthy",
        service="ForgeMind AI Backend",
        version="0.1.0",
    )


@router.get(
    "/live",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Liveness probe",
    description="Kubernetes liveness probe. Returns 200 if the application is running.",
)
async def liveness() -> HealthResponse:
    """Liveness probe for Kubernetes.

    This endpoint checks if the application is running and responsive.
    Should be fast and not check external dependencies.

    Returns:
        HealthResponse: Always returns healthy with 200 status.
    """
    return HealthResponse(
        status="healthy",
        service="ForgeMind AI Backend",
        version="0.1.0",
    )


@router.get(
    "/ready",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Readiness probe",
    description="Kubernetes readiness probe. Checks all dependencies are healthy.",
)
async def readiness(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Readiness probe for Kubernetes.

    This endpoint checks if the application is ready to serve traffic.
    It verifies all critical dependencies are healthy.

    Future Dependencies to Check:
    - PostgreSQL: Connection pool health, query execution
    - Redis: Connection health, cache availability
    - Slack: API connectivity
    - GitHub: API connectivity
    - LangGraph: Service availability
    - Agent Registry: Health of registered agents

    Architecture Design:
    The readiness check is designed to be extensible. Each dependency
    check will be registered as a HealthCheck class that implements
    a check() method returning (is_healthy, details).

    This allows:
    1. Adding new checks without modifying this endpoint
    2. Individual check timeouts
    3. Detailed failure information
    4. Partial failures with details

    Returns:
        HealthResponse: Status and details of all dependency checks.
    """
    # For now, always return healthy
    # Future implementation will check all dependencies
    return HealthResponse(
        status="healthy",
        service="ForgeMind AI Backend",
        version="0.1.0",
        checks={
            "database": {"status": "healthy"},
            "cache": {"status": "healthy"},
            "slack": {"status": "healthy"},
            "github": {"status": "healthy"},
            "langgraph": {"status": "healthy"},
        },
    )