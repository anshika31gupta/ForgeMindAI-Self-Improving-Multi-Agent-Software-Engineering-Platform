"""Database Engine Configuration.

Configures the async SQLAlchemy engine with connection pooling
and production-ready settings.

Why Async Engine:
1. Non-blocking database operations
2. Better throughput under load
3. Efficient connection utilization
4. Native async/await support
5. Compatibility with async frameworks

Connection Pool Configuration:
- min_size: Minimum connections to maintain
- max_size: Maximum connections allowed
- timeout: Connection acquisition timeout
- health_check: Periodic connection validation
- idle_in_transaction_session_timeout: Session cleanup
"""

import asyncio
from typing import Optional
from urllib.parse import quote_plus

from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    async_engine_from_config,
    create_async_engine,
)
from sqlalchemy.pool import NullPool, AsyncAdaptedQueuePool

from app.config import get_settings


def create_engine(
    database_url: Optional[str] = None,
    pool_size: int = 10,
    max_overflow: int = 20,
    pool_timeout: int = 30,
    echo: bool = False,
    echo_pool: bool = False,
) -> AsyncEngine:
    """Create an async SQLAlchemy engine.

    This function creates a production-ready async engine with
    proper connection pooling and configuration.

    Args:
        database_url: PostgreSQL connection URL. If None, reads from settings.
        pool_size: Number of connections to maintain in the pool.
        max_overflow: Maximum number of overflow connections.
        pool_timeout: Timeout for getting a connection from the pool.
        echo: Enable SQL logging.
        echo_pool: Enable connection pool logging.

    Returns:
        Configured async SQLAlchemy engine.

    Example:
        >>> engine = create_engine()
        >>> async with engine.connect() as conn:
        ...     result = await conn.execute(text("SELECT 1"))
    """
    if database_url is None:
        settings = get_settings()
        database_url = _build_database_url(settings)

    # Create engine with production-ready configuration
    engine = create_async_engine(
        database_url,
        # Connection Pool Configuration
        pool_size=pool_size,
        max_overflow=max_overflow,
        pool_timeout=pool_timeout,
        pool_recycle=3600,  # Recycle connections after 1 hour
        pool_pre_ping=True,  # Check connection before using
        pool_use_lifo=True,  # Use LIFO for better performance
        
        # Async Configuration
        connect_args={
            "statement_timeout": 30000,  # 30 seconds (milliseconds)
            "idle_in_transaction_session_timeout": 60000,  # 60 seconds
            "keepalives_idle": 30,  # Send keepalive every 30 seconds
            "keepalives_interval": 10,
            "keepalives_count": 3,
        },
        
        # Logging Configuration
        echo=echo,
        echo_pool=echo_pool,
        
        # Performance Configuration
        max_identifier_length=63,  # PostgreSQL identifier length limit
        
        # JSON serialization
        json_serializer=lambda obj: __import__("json").dumps(obj),
        json_deserializer=lambda obj: __import__("json").loads(obj),
    )

    return engine


def _build_database_url(settings) -> str:
    """Build PostgreSQL connection URL from settings.

    Args:
        settings: Application settings.

    Returns:
        PostgreSQL connection URL.
    """
    # Get database configuration from settings
    # Note: These settings will be added to config.py in later milestone
    host = getattr(settings, "db_host", "localhost")
    port = getattr(settings, "db_port", 5432)
    database = getattr(settings, "db_name", "forgemind")
    user = getattr(settings, "db_user", "forgemind")
    password = getattr(settings, "db_password", "")
    
    # URL encode password to handle special characters
    password_encoded = quote_plus(password) if password else ""
    
    # Build asyncpg URL
    # Asyncpg requires postgresql+asyncpg:// scheme
    return f"postgresql+asyncpg://{user}:{password_encoded}@{host}:{port}/{database}"


# Global engine instance (created lazily)
_engine: Optional[AsyncEngine] = None


def get_engine() -> AsyncEngine:
    """Get or create the global engine instance.

    Uses lazy initialization to ensure engine is created only once.

    Returns:
        AsyncEngine: Configured database engine.
    """
    global _engine
    if _engine is None:
        _engine = create_engine()
    return _engine


async def close_engine() -> None:
    """Close the global engine and dispose of connection pool.

    This should be called during application shutdown to cleanly
    close all database connections.
    """
    global _engine
    if _engine is not None:
        await _engine.dispose()
        _engine = None