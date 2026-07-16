# app/core/dependencies/__init__.py

"""
Exported core dependencies for FastAPI and Python dependency injection.
"""

from app.core.dependencies.container import (
    DIContainer,
    get_db,
    get_logger,
    get_redis,
    get_settings,
)

__all__ = [
    "DIContainer",
    "get_db",
    "get_redis",
    "get_settings",
    "get_logger",
]