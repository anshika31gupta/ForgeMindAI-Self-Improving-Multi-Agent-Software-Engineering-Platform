"""Event domain model.

This module defines the core Event entity that flows through the event system.
All events in the system must conform to this model.
"""

from dataclasses import dataclass, field
from datetime import datetime
from enum import Enum
from typing import Any, Dict, Optional, Union
from uuid import UUID, uuid4


class EventStatus(str, Enum):
    """Status of an event in the system."""
    
    CREATED = "created"
    PUBLISHED = "published"
    QUEUED = "queued"
    DISPATCHING = "dispatching"
    PROCESSED = "processed"
    FAILED = "failed"
    RETRYING = "retrying"
    DEAD_LETTERED = "dead_lettered"


class EventPriority(str, Enum):
    """Priority levels for events."""
    
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"
    
    def to_int(self) -> int:
        """Convert priority to integer value for queue ordering."""
        mapping = {
            EventPriority.HIGH: 0,
            EventPriority.MEDIUM: 1,
            EventPriority.LOW: 2,
        }
        return mapping[self]


@dataclass
class Event:
    """Core event entity.
    
    All events that flow through the system must be represented by this
    class. It provides a consistent structure for all events with
    support for metadata, correlation, and versioning.
    """
    
    event_id: UUID = field(default_factory=uuid4)
    event_type: str = ""
    timestamp: datetime = field(default_factory=datetime.utcnow)
    correlation_id: Optional[UUID] = None
    causation_id: Optional[UUID] = None
    aggregate_id: Optional[str] = None
    source: str = "system"
    priority: EventPriority = EventPriority.MEDIUM
    payload: Dict[str, Any] = field(default_factory=dict)
    metadata: Dict[str, Any] = field(default_factory=dict)
    version: int = 1
    status: EventStatus = EventStatus.CREATED
    retry_count: int = 0
    max_retries: int = 3
    scheduled_for: Optional[datetime] = None
    
    def __post_init__(self) -> None:
        """Validate event after initialization."""
        if not self.event_type:
            raise ValueError("event_type is required")
        
        if not isinstance(self.payload, dict):
            raise TypeError("payload must be a dictionary")
        
        if not isinstance(self.metadata, dict):
            raise TypeError("metadata must be a dictionary")
        
        if self.version < 1:
            raise ValueError("version must be >= 1")
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert event to dictionary.
        
        Returns:
            Dictionary representation of the event.
        """
        return {
            "event_id": str(self.event_id),
            "event_type": self.event_type,
            "timestamp": self.timestamp.isoformat(),
            "correlation_id": str(self.correlation_id) if self.correlation_id else None,
            "causation_id": str(self.causation_id) if self.causation_id else None,
            "aggregate_id": self.aggregate_id,
            "source": self.source,
            "priority": self.priority.value,
            "payload": self.payload,
            "metadata": self.metadata,
            "version": self.version,
            "status": self.status.value,
            "retry_count": self.retry_count,
            "max_retries": self.max_retries,
            "scheduled_for": self.scheduled_for.isoformat() if self.scheduled_for else None,
        }
    
    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "Event":
        """Create an event from a dictionary.
        
        Args:
            data: Dictionary representation of an event.
            
        Returns:
            Event instance.
            
        Raises:
            ValueError: If required fields are missing or invalid.
        """
        if "event_type" not in data:
            raise ValueError("event_type is required")
        
        event = cls(
            event_id=UUID(data["event_id"]) if "event_id" in data and data["event_id"] else uuid4(),
            event_type=data["event_type"],
            timestamp=datetime.fromisoformat(data["timestamp"]) if "timestamp" in data else datetime.utcnow(),
            correlation_id=UUID(data["correlation_id"]) if data.get("correlation_id") else None,
            causation_id=UUID(data["causation_id"]) if data.get("causation_id") else None,
            aggregate_id=data.get("aggregate_id"),
            source=data.get("source", "system"),
            priority=EventPriority(data.get("priority", "medium")),
            payload=data.get("payload", {}),
            metadata=data.get("metadata", {}),
            version=data.get("version", 1),
            status=EventStatus(data.get("status", "created")),
            retry_count=data.get("retry_count", 0),
            max_retries=data.get("max_retries", 3),
            scheduled_for=datetime.fromisoformat(data["scheduled_for"]) if data.get("scheduled_for") else None,
        )
        return event
    
    def with_status(self, status: EventStatus) -> "Event":
        """Create a new event with an updated status.
        
        Args:
            status: New status.
            
        Returns:
            New event instance with updated status.
        """
        return Event(
            event_id=self.event_id,
            event_type=self.event_type,
            timestamp=self.timestamp,
            correlation_id=self.correlation_id,
            causation_id=self.causation_id,
            aggregate_id=self.aggregate_id,
            source=self.source,
            priority=self.priority,
            payload=self.payload,
            metadata=self.metadata,
            version=self.version,
            status=status,
            retry_count=self.retry_count,
            max_retries=self.max_retries,
            scheduled_for=self.scheduled_for,
        )
    
    def with_retry(self) -> "Event":
        """Create a new event with incremented retry count.
        
        Returns:
            New event instance with retry count incremented.
        """
        return Event(
            event_id=self.event_id,
            event_type=self.event_type,
            timestamp=self.timestamp,
            correlation_id=self.correlation_id,
            causation_id=self.causation_id,
            aggregate_id=self.aggregate_id,
            source=self.source,
            priority=self.priority,
            payload=self.payload,
            metadata=self.metadata,
            version=self.version,
            status=EventStatus.RETRYING,
            retry_count=self.retry_count + 1,
            max_retries=self.max_retries,
            scheduled_for=self.scheduled_for,
        )
    
    def should_retry(self) -> bool:
        """Check if the event should be retried.
        
        Returns:
            True if the event should be retried.
        """
        return self.retry_count < self.max_retries
    
    @property
    def is_high_priority(self) -> bool:
        """Check if this is a high priority event."""
        return self.priority == EventPriority.HIGH
    
    @property
    def is_low_priority(self) -> bool:
        """Check if this is a low priority event."""
        return self.priority == EventPriority.LOW