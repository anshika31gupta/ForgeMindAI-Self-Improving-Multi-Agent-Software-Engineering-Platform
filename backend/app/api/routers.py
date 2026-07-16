"""Centralized API Router Registration.

All API routes are registered in a single location to maintain
a clear overview of the API surface and prevent route conflicts.

Why Centralized Routing is Important:
1. Single Source of Truth: All routes visible in one place
2. Conflict Prevention: Catch duplicate route definitions early
3. Version Management: Clear separation between API versions
4. Documentation: Easy to generate API documentation
5. Testing: Simple to test all routes in isolation
6. Extensibility: New routes added in one location
"""

from fastapi import APIRouter, FastAPI

from app.api.v1 import health, version


def register_routers(app: FastAPI) -> None:
    """Register all API routers with the FastAPI application.

    Routes are organized by:
    - Version (v1, v2, etc.)
    - Function (health, version, agents, etc.)

    Args:
        app: FastAPI application instance.
    """
    # API Version 1 Router
    v1_router = APIRouter(prefix="/api/v1", tags=["v1"])

    # Register health endpoints
    v1_router.include_router(
        health.router,
        prefix="/health",
        tags=["health"],
    )

    # Register version endpoints
    v1_router.include_router(
        version.router,
        prefix="/version",
        tags=["version"],
    )

    # Future endpoints (commented placeholders)
    # v1_router.include_router(
    #     agents.router,
    #     prefix="/agents",
    #     tags=["agents"],
    # )
    # v1_router.include_router(
    #     workflows.router,
    #     prefix="/workflows",
    #     tags=["workflows"],
    # )

    # Register root router for non-versioned endpoints
    root_router = APIRouter()
    root_router.include_router(health.router, prefix="/health", tags=["health"])
    root_router.include_router(version.router, prefix="/version", tags=["version"])

    # Include routers in app
    app.include_router(v1_router)
    app.include_router(root_router)

    # Register root endpoint
    @app.get("/", tags=["root"])
    async def root() -> dict:
        """Root endpoint providing service information."""
        return {
            "service": "ForgeMind AI Backend",
            "version": "0.1.0",
            "docs": "/api/docs",
            "status": "operational",
        }