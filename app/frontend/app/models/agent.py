"""
Agent Database Model.
"""

import uuid
from typing import TYPE_CHECKING, List
from sqlalchemy import String, Text, ForeignKey, Float, Index
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import BaseModel

if TYPE_CHECKING:
    from app.models.project import Project
    from app.models.task import Task


class Agent(BaseModel):
    """
    Agent model representing AI personalities or configurations.
    """
    __tablename__ = "agents"

    name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )
    system_instruction: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )
    model_name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
        default="gemini-2.5-flash",
    )
    temperature: Mapped[float] = mapped_column(
        Float,
        nullable=False,
        default=0.7,
    )
    project_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("projects.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    # Relationships
    project: Mapped["Project"] = relationship(
        "Project",
        back_populates="agents",
    )
    tasks: Mapped[List["Task"]] = relationship(
        "Task",
        back_populates="agent",
    )

    __table_args__ = (
        Index("ix_agents_project_name", "project_id", "name"),
    )
