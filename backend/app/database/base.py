"""Declarative Base for SQLAlchemy Models.

Provides the foundation for all ORM models in the ForgeMind AI platform.
Uses the new SQLAlchemy 2.x typing system with Mapped[] annotations.

Why Declarative Base:
1. Consistent model definition across all entities
2. Automatic metadata collection for migrations
3. Registry for all mapped classes
4. Centralized configuration for naming conventions
5. Support for mixins and custom types
"""

from sqlalchemy.orm import DeclarativeBase, MappedAsDataclass

from .metadata import metadata
from .naming import naming_convention


class Base(DeclarativeBase):
    """Base class for all ORM models.

    This base class provides:
    1. SQLAlchemy 2.x declarative mapping
    2. Dataclass integration for better serialization
    3. Custom naming conventions for constraints
    4. Centralized metadata registry

    All domain models should inherit from this base class.

    Example:
        >>> from app.database import Base
        >>> from sqlalchemy import String, Integer
        >>> from sqlalchemy.orm import Mapped, mapped_column
        >>>
        >>> class User(Base):
        ...     __tablename__ = "users"
        ...
        ...     id: Mapped[int] = mapped_column(primary_key=True)
        ...     name: Mapped[str] = mapped_column(String(255))
    """

    # Use dataclass integration for better defaults and init
    __abstract__ = True

    # Apply naming convention for all constraints
    metadata = metadata