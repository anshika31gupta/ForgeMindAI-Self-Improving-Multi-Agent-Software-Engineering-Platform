"""FastAPI Application Factory.

Implements the application factory pattern for creating and configuring
the FastAPI application instance. This centralizes all application setup
and ensures consistent configuration across environments.

Architectural Decisions:
1. Factory Pattern: Allows multiple application instances for testing
2. Explicit Configuration: All settings passed explicitly, no global state
3. Versioned API: Supports future API versioning
4. Production-Ready: Proper metadata, docs, and error handling
5. Extensible: Easy to add new middleware, routes, and dependencies
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routers import register_routers
from app.config import Settings, get_settings
from app.core.middleware.error_handler import ErrorHandlerMiddleware
from app.core.middleware.request_id import RequestIDMiddleware
from app.core.middleware.timing import TimingMiddleware
from app.lifespan import lifespan


def create_app(settings: Settings | None = None) -> FastAPI:
    """Create and configure the FastAPI application instance.

    Args:
        settings: Application configuration. If None, loads from environment.

    Returns:
        Configured FastAPI application instance.
    """
    if settings is None:
        settings = get_settings()

    # Initialize FastAPI with production-ready configuration
    app = FastAPI(
        title="ForgeMind AI Backend",
        description="Production backend for multi-agent AI engineering platform",
        version="0.1.0",
        # OpenAPI configuration
        openapi_url="/api/openapi.json",
        docs_url="/api/docs" if settings.environment != "production" else None,
        redoc_url="/api/redoc" if settings.environment != "production" else None,
        # Lifespan context manager for startup/shutdown
        lifespan=lifespan,
        # API versioning through path prefix
        root_path="/api/v1",
        # Security best practices
        servers=[
            {"url": "https://api.forgemind.ai", "description": "Production"},
            {"url": "https://staging.forgemind.ai", "description": "Staging"},
        ],
    )

    # Register middleware (order matters!)
    _register_middleware(app)

    # Register API routes
    register_routers(app)

    return app


def _register_middleware(app: FastAPI) -> None:
    """Register middleware in the correct order.

    Middleware Execution Order (LIFO - Last In, First Out):
    1. ErrorHandler - Catches all exceptions first (outermost)
    2. Timing - Measures request duration
    3. RequestID - Generates/validates request IDs
    4. CORSMiddleware - Handles CORS (innermost)

    Why this order:
    - ErrorHandler must catch ALL exceptions, including from other middleware
    - Timing should measure the entire request lifecycle
    - RequestID should be available to all middleware
    - CORS should be the first to process (innermost for FastAPI)
    """
    # Add CORS middleware (should be innermost)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # Configure properly for production
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Add custom middleware
    app.add_middleware(TimingMiddleware)
    app.add_middleware(RequestIDMiddleware)
    app.add_middleware(ErrorHandlerMiddleware)