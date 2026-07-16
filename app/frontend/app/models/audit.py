"""
AuditLog Database Model.
"""

import uuid
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, ForeignKey, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.user import User


class AuditLog(BaseModel):
    """
    AuditLog model tracks all high-impact actions inside the application.
    """
    __tablename__ = "audit_logs"

    user_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET_NULL"),
        nullable=True,
        index=True,
    )
    action: Mapped[str] = mapped_column(
        String(100),  # e.g., 'create_project', 'delete_task', 'login'
        nullable=False,
    )
    entity_type: Mapped[str] = mapped_column(
        String(100),  # e.g., 'Project', 'Task', 'User'
        nullable=False,
    )
    entity_id: Mapped[uuid.UUID | None] = mapped_column(
        nullable=True,
        index=True,
    )
    payload: Mapped[str | None] = mapped_column(
        Text,  # Stored as JSON string representation for audit metadata
        nullable=True,
    )

    # Relationships
    user: Mapped["User | None"] = relationship(
        "User",
        back_populates="audit_logs",
    )

    __table_args__ = (
        Index("ix_audit_logs_action_created", "action", "created_at"),
    )
