"""
Conversation Database Model.
"""

import uuid
from typing import TYPE_CHECKING, List
from sqlalchemy import String, ForeignKey, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.project import Project
    from app.models.message import Message


class Conversation(BaseModel):
    """
    Conversation represents a thread of messages within a project.
    """
    __tablename__ = "conversations"

    title: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )
    project_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("projects.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    # Relationships
    project: Mapped["Project"] = relationship(
        "Project",
        back_populates="conversations",
    )
    messages: Mapped[List["Message"]] = relationship(
        "Message",
        back_populates="conversation",
        cascade="all, delete-orphan",
    )

    __table_args__ = (
        Index("ix_conversations_project_created", "project_id", "created_at"),
    )
