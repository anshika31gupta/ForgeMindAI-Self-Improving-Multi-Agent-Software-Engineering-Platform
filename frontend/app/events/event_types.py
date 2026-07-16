"""
Domain event types and schemas.
"""

import uuid
from datetime import datetime, UTC
from pydantic import BaseModel, Field


class Event(BaseModel):
    """Base Class for all system domain events."""
    event_id: uuid.UUID = Field(default_factory=uuid.uuid4)
    event_type: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(UTC))
    payload: dict = Field(default_factory=dict)


class UserCreatedEvent(Event):
    """Fired when a user is successfully registered."""
    event_type: str = "user.created"


class ProjectCreatedEvent(Event):
    """Fired when a new project is created."""
    event_type: str = "project.created"


class TaskStatusChangedEvent(Event):
    """Fired when a task's status transitions."""
    event_type: str = "task.status_changed"
