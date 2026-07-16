"""
Database models package initializer.

Ensures all models are imported so that SQLAlchemy's declarative base
metadata registration works properly.
"""

from app.models.base import Base, BaseModel
from app.models.user import User
from app.models.project import Project
from app.models.conversation import Conversation
from app.models.message import Message
from app.models.agent import Agent
from app.models.task import Task
from app.models.audit import AuditLog

__all__ = [
    "Base",
    "BaseModel",
    "User",
    "Project",
    "Conversation",
    "Message",
    "Agent",
    "Task",
    "AuditLog",
]
