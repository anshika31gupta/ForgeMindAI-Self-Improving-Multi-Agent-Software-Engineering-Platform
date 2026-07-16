# app/core/dependencies/container.py

"""
Core Dependency Injection Container.

Provides production-ready database session provider, redis client provider,
settings provider, and structured logger provider, along with standard
FastAPI dependency injection helpers.
"""

from collections.abc import AsyncGenerator
from typing import Any, cast
import structlog
from redis.asyncio import ConnectionPool, Redis
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

# Robust import of Settings with graceful fallback for a highly modular layout
try:
    from app.core.config import Settings, settings as app_settings
except ImportError:
    from pydantic import Field
    try:
        from pydantic_settings import BaseSettings, SettingsConfigDict
    except ImportError:
        from pydantic import BaseModel as BaseSettings  # type: ignore

        class SettingsConfigDict:  # type: ignore
            pass

    class Settings(BaseSettings):  # type: ignore
        """Fallback Settings class when app.core.config is unavailable."""
        DATABASE_URL: str = Field(
            default="postgresql+asyncpg://postgres:postgres@localhost:5432/app",
            description="Async SQLAlchemy database connection URL"
        )
        DB_ECHO: bool = Field(default=False, description="SQLAlchemy query log echo")
        DB_POOL_SIZE: int = Field(default=20, description="Database connection pool size")
        DB_MAX_OVERFLOW: int = Field(default=10, description="Database pool max overflow limit")
        
        REDIS_URL: str = Field(default="redis://localhost:6379/0", description="Redis connection URL")
        REDIS_MAX_CONNECTIONS: int = Field(default=50, description="Redis pool max connections")
        
        ENVIRONMENT: str = Field(default="production", description="Environment stage name")

        if "SettingsConfigDict" in globals() and hasattr(SettingsConfigDict, "__init__"):
            model_config = SettingsConfigDict(
                env_file=".env",
                env_file_encoding="utf-8",
                extra="ignore"
            )

    app_settings = Settings()


class DIContainer:
    """
    Dependency Injection Container managing lifecycles of core resources.
    Follows the Singleton pattern for globally shared resource management.
    """
    _instance: "DIContainer | None" = None

    def __init__(self, settings: Any = None) -> None:
        self.settings = settings or app_settings
        self.logger = structlog.get_logger("app.core.dependencies")
        
        # Database Engine and Session Factory
        self._engine: AsyncEngine | None = None
        self._session_factory: async_sessionmaker[AsyncSession] | None = None
        
        # Redis Client and Connection Pool
        self._redis_pool: ConnectionPool | None = None
        self._redis_client: Redis | None = None

    @classmethod
    def get_instance(cls) -> "DIContainer":
        """Retrieve the singleton instance of the container."""
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    @classmethod
    def set_instance(cls, container: "DIContainer") -> None:
        """Explicitly override the singleton instance (primarily for testing)."""
        cls._instance = container

    @property
    def engine(self) -> AsyncEngine:
        """Get the initialized SQLAlchemy AsyncEngine."""
        if self._engine is None:
            raise RuntimeError("DIContainer database engine is not initialized. Call initialize() first.")
        return self._engine

    @property
    def session_factory(self) -> async_sessionmaker[AsyncSession]:
        """Get the initialized SQLAlchemy session maker."""
        if self._session_factory is None:
            raise RuntimeError("DIContainer session factory is not initialized. Call initialize() first.")
        return self._session_factory

    @property
    def redis_client(self) -> Redis:
        """Get the active Redis client."""
        if self._redis_client is None:
            raise RuntimeError("DIContainer Redis client is not initialized. Call initialize() first.")
        return self._redis_client

    async def initialize(self) -> None:
        """
        Initialize all long-lived resources, pools, and network connections.
        Should be called during application startup / lifespan initialization.
        """
        self.logger.info("Initializing core DI Container resources")

        # Database Setup
        try:
            self._engine = create_async_engine(
                self.settings.DATABASE_URL,
                echo=self.settings.DB_ECHO,
                pool_pre_ping=True,
                pool_size=self.settings.DB_POOL_SIZE,
                max_overflow=self.settings.DB_MAX_OVERFLOW,
            )
            self._session_factory = async_sessionmaker(
                bind=self._engine,
                class_=AsyncSession,
                expire_on_commit=False,
                autocommit=False,
                autoflush=False,
            )
            self.logger.info("SQLAlchemy AsyncEngine initialized successfully")
        except Exception as e:
            self.logger.critical("Failed to initialize SQLAlchemy AsyncEngine", error=str(e))
            raise

        # Redis Setup
        try:
            self._redis_pool = ConnectionPool.from_url(
                self.settings.REDIS_URL,
                encoding="utf-8",
                decode_responses=True,
                max_connections=self.settings.REDIS_MAX_CONNECTIONS,
            )
            self._redis_client = Redis(connection_pool=self._redis_pool)
            self.logger.info("Redis Connection Pool and Client initialized successfully")
        except Exception as e:
            self.logger.critical("Failed to initialize Redis Connection Pool", error=str(e))
            raise

    async def close(self) -> None:
        """
        Gracefully close and cleanup all active connections and resource pools.
        Should be called during application shutdown / lifespan cleanup.
        """
        self.logger.info("Closing core DI Container resources")

        if self._redis_client:
            try:
                await self._redis_client.close()
            except Exception as e:
                self.logger.error("Error closing Redis client", error=str(e))

        if self._redis_pool:
            try:
                await self._redis_pool.disconnect()
            except Exception as e:
                self.logger.error("Error disconnecting Redis pool", error=str(e))

        if self._engine:
            try:
                await self._engine.dispose()
            except Exception as e:
                self.logger.error("Error disposing SQLAlchemy database engine", error=str(e))

        self.logger.info("DI Container resources closed successfully")


# FastAPI Dependency Helpers

async def get_settings() -> Any:
    """FastAPI Dependency injection provider for application settings."""
    return DIContainer.get_instance().settings


async def get_logger() -> Any:
    """FastAPI Dependency injection provider for structlog logger."""
    return DIContainer.get_instance().logger


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """
    FastAPI Dependency injection provider for a scoped database session.
    Automatically handles transaction rollback on exceptions and session closing.
    """
    container = DIContainer.get_instance()
    async with container.session_factory() as session:
        try:
            yield session
        except Exception as e:
            await session.rollback()
            container.logger.error(
                "Database transaction automatically rolled back due to an unhandled exception",
                error=str(e)
            )
            raise
        finally:
            await session.close()


async def get_redis() -> AsyncGenerator[Redis, None]:
    """
    FastAPI Dependency injection provider for the active Redis client.
    Returns the thread-safe connection-pooled Redis instance.
    """
    yield DIContainer.get_instance().redis_client