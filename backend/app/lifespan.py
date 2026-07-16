"""FastAPI Lifespan Management.

Implements the application lifecycle using FastAPI's lifespan context manager.
This replaces the deprecated @app.on_event decorators with cleaner async context
management.

Why Lifespan is Preferred:
1. Context Managers: Proper resource acquisition/release with async/await
2. Error Handling: Exceptions during startup/shutdown are properly propagated
3. Type Safety: Full type hints support
4. Composition: Multiple lifespan managers can be nested
5. Testing: Easy to test startup/shutdown in isolation
6. Cleaner Code: No global state, explicit resource management
"""

from contextlib import asynccontextmanager
from typing import AsyncGenerator

from fastapi import FastAPI

from app.config import get_settings
from app.core.dependencies.container import Container


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """Manage the application lifecycle.

    This context manager handles startup initialization and graceful
    shutdown of all application resources.

    Startup Sequence:
    1. Load configuration from environment
    2. Initialize structured logging (structlog)
    3. Initialize OpenTelemetry (tracing)
    4. Register agent registry placeholder
    5. Register dependency container
    6. Verify critical dependencies (future health checks)

    Shutdown Sequence:
    1. Signal unready state (health checks fail)
    2. Flush log buffers to ensure all logs are written
    3. Flush OpenTelemetry spans
    4. Clean up dependency container
    5. Release any remaining resources
    """
    # Startup Phase
    print("🚀 Starting ForgeMind AI Backend...")

    # 1. Load configuration
    settings = get_settings()
    app.state.settings = settings

    # 2. Initialize logging (placeholder - actual implementation later)
    _init_logging(settings)

    # 3. Initialize OpenTelemetry (placeholder - actual implementation later)
    _init_opentelemetry(settings)

    # 4. Register agent registry (placeholder)
    app.state.agent_registry = {}

    # 5. Initialize dependency container
    container = Container(settings)
    app.state.container = container

    print(f"✅ Backend initialized successfully (environment: {settings.environment})")

    # Yield control to the application
    yield

    # Shutdown Phase
    print("🔄 Shutting down ForgeMind AI Backend...")

    # 1. Flush logs
    _flush_logs()

    # 2. Flush OpenTelemetry spans
    _flush_opentelemetry()

    # 3. Clean up container
    if hasattr(app.state, "container"):
        app.state.container.cleanup()

    print("✅ Backend shutdown complete")


def _init_logging(settings) -> None:
    """Initialize structured logging with structlog.

    This is a placeholder for the actual logging implementation.
    Future implementation will include:
    - JSON formatting for production
    - Console formatting for development
    - Log level configuration
    - Request ID injection
    """
    # Placeholder - logging will be implemented in later milestone
    pass


def _init_opentelemetry(settings) -> None:
    """Initialize OpenTelemetry for distributed tracing.

    This is a placeholder for the actual OpenTelemetry implementation.
    Future implementation will include:
    - Trace exporters (Jaeger, Zipkin, or OTLP)
    - Metric exporters
    - Span processors
    - Sampling configuration
    """
    # Placeholder - OpenTelemetry will be implemented in later milestone
    pass


def _flush_logs() -> None:
    """Flush all log buffers to ensure logs are written."""
    # Placeholder - will be implemented with structlog
    pass


def _flush_opentelemetry() -> None:
    """Flush all OpenTelemetry spans to exporters."""
    # Placeholder - will be implemented with OpenTelemetry
    pass