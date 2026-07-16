"""
Task Database Model.
"""

import uuid
from typing import TYPE_CHECKING
from sqlalchemy import String, Text, ForeignKey, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.project import Project
    from app.models.user import User
    from app.models.agent import Agent


class Task(BaseModel):
    """
    Task model represents actionable items within a project assigned to a User or an Agent.
    """
    __tablename__ = "tasks"

    title: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )
    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )
    status: Mapped[str] = mapped_column(
        String(50),  # e.g., 'todo', 'in_progress', 'done', 'failed'
        nullable=False,
        default="todo",
    )
    priority: Mapped[str] = mapped_column(
        String(50),  # e.g., 'low', 'medium', 'high', 'critical'
        nullable=False,
        default="medium",
    )
    project_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("projects.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    assignee_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET_NULL"),
        nullable=True,
        index=True,
    )
    agent_id: Mapped[uuid.UUID | None] = mapped_column(
        ForeignKey("agents.id", ondelete="SET_NULL"),
        nullable=True,
        index=True,
    )

    # Relationships
    project: Mapped["Project"] = relationship(
        "Project",
        back_populates="tasks",
    )
    assignee: Mapped["User | None"] = relationship(
        "User",
        back_populates="assigned_tasks",
    )
    agent: Mapped["Agent | None"] = relationship(
        "Agent",
        back_populates="tasks",
    )

    __table_args__ = (
        Index("ix_tasks_project_status", "project_id", "status"),
    )
