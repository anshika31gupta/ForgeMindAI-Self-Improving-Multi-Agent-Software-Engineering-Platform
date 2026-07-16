"""Session Management for SQLAlchemy.

Provides async session management with context managers and
scoped sessions for the ForgeMind AI platform.

Why Scoped Sessions:
1. Thread-safe session management
2. Automatic session cleanup
3. Context-aware session lifecycle
4. Proper resource management
5. Easy integration with dependency injection

Session Lifecycle:
1. Create session for request
2. Execute operations with session
3. Commit or rollback based on success
4. Close session in finally block
5. Return session to pool
"""

from contextlib import asynccontextmanager
from typing import AsyncGenerator, Optional

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker

from .engine import get_engine


class AsyncSessionFactory:
    """Factory for creating async SQLAlchemy sessions.

    Manages session creation with proper configuration and
    lifecycle management.

    Attributes:
        sessionmaker: Configured async session maker.
    """

    def __init__(self) -> None:
        """Initialize the session factory with engine."""
        engine = get_engine()
        self.sessionmaker = async_sessionmaker(
            engine,
            class_=AsyncSession,
            expire_on_commit=False,  # Keep objects usable after commit
            autocommit=False,  # Explicit commit control
            autoflush=False,  # Explicit flush control
            twophase=False,  # No two-phase commit needed
        )

    def create_session(self) -> AsyncSession:
        """Create a new async session.

        Returns:
            AsyncSession: New session instance.
        """
        return self.sessionmaker()


# Global session factory instance
_session_factory: Optional[AsyncSessionFactory] = None


def get_session_factory() -> AsyncSessionFactory:
    """Get or create the global session factory.

    Returns:
        AsyncSessionFactory: Session factory instance.
    """
    global _session_factory
    if _session_factory is None:
        _session_factory = AsyncSessionFactory()
    return _session_factory


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    """Dependency provider for FastAPI sessions.

    This function can be used with FastAPI's Depends() to inject
    a session into endpoints.

    Yields:
        AsyncSession: Database session for the request.

    Example:
        >>> @app.get("/users")
        ... async def get_users(session: AsyncSession = Depends(get_session)):
        ...     return await session.execute(select(User))
    """
    factory = get_session_factory()
    session = factory.create_session()
    try:
        yield session
    finally:
        await session.close()


@asynccontextmanager
async def session_context() -> AsyncGenerator[AsyncSession, None]:
    """Context manager for session lifecycle.

    Provides a clean way to manage sessions with automatic cleanup.

    Yields:
        AsyncSession: Database session.

    Example:
        >>> async with session_context() as session:
        ...     result = await session.execute(select(User))
        ...     return result.scalars().all()
    """
    factory = get_session_factory()
    session = factory.create_session()
    try:
        yield session
        await session.commit()
    except Exception:
        await session.rollback()
        raise
    finally:
        await session.close()


@asynccontextmanager
async def transaction_context() -> AsyncGenerator[AsyncSession, None]:
    """Context manager for transaction lifecycle.

    Similar to session_context but automatically handles
    begin/commit/rollback.

    Yields:
        AsyncSession: Database session with active transaction.

    Example:
        >>> async with transaction_context() as session:
        ...     # All operations in this block are in a transaction
        ...     await session.execute(insert(User).values(name="test"))
        ...     # Transaction automatically commits on success
    """
    async with session_context() as session:
        async with session.begin():
            yield session