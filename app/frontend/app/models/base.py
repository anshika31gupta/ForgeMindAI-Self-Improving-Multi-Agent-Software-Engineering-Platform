"""
Base Declarative Model and Mixins for SQLAlchemy 2.0.
"""

import uuid
from datetime import datetime
from sqlalchemy import DateTime, Boolean
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy.sql import func


class Base(DeclarativeBase):
    """Base class for all SQLAlchemy declarative models."""
    pass


class BaseModel(Base):
    """
    Abstract Base Model with standard enterprise-grade attributes:
    - UUID Primary Key
    - UTC created_at / updated_at timestamps
    - Soft delete attributes (is_deleted, deleted_at)
    """
    __abstract__ = True

    id: Mapped[uuid.UUID] = mapped_column(
        primary_key=True,
        default=uuid.uuid4,
        sort_order=-10,  # Ensure ID is always the first column in generated tables
    )
    
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
        sort_order=100,  # Place audit columns at the end
    )
    
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
        sort_order=101,
    )
    
    is_deleted: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False,
        server_default="false",
        sort_order=102,
    )
    
    deleted_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
        default=None,
        sort_order=103,
    )

    def soft_delete(self) -> None:
        """Mark the entity as soft-deleted."""
        self.is_deleted = True
        self.deleted_at = func.now()
