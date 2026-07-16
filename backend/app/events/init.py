"""Event system package for ForgeMind AI backend.

This package provides a complete event-driven architecture with support for:
- Event publishing and subscribing
- Priority-based event processing
- Retry mechanisms with exponential backoff
- Dead letter queue for failed events
- Middleware support for cross-cutting concerns
- Metrics and logging
- Async-first design
"""

from .base import EventHandler, EventMiddleware, EventFilter
from .event import Event, EventStatus, EventPriority
from .event_types import EventType, EventCategory
from .publisher import EventPublisher
from .subscriber import EventSubscriber, Subscription
from .dispatcher import EventDispatcher
from .registry import EventRegistry
from .handlers import (
    UserCreatedHandler,
    ProjectCreatedHandler,
    ChatRequestedHandler,
    AgentStartedHandler,
    TaskCompletedHandler,
    DeploymentFinishedHandler,
)
from .middleware import (
    LoggingMiddleware,
    MetricsMiddleware,
    ExceptionMiddleware,
    ValidationMiddleware,
)
from .queue import EventQueue, PriorityEventQueue, DelayedEventQueue, BatchEventQueue
from .retry import RetryPolicy, ExponentialBackoffRetry, RetryContext
from .dead_letter import DeadLetterQueue, DeadLetterEntry
from .exceptions import (
    EventError,
    EventNotFoundError,
    DuplicateSubscriberError,
    HandlerExecutionError,
    SerializationError,
    RetryExceededError,
    DeadLetterError,
    InvalidEventError,
    PublisherError,
    SubscriberError,
)
from .serializer import EventSerializer, JSONEventSerializer
from .metrics import EventMetrics, MetricsCollector

__all__ = [
    # Core
    "Event",
    "EventStatus",
    "EventPriority",
    "EventType",
    "EventCategory",
    
    # Base
    "EventHandler",
    "EventMiddleware",
    "EventFilter",
    
    # Publisher
    "EventPublisher",
    
    # Subscriber
    "EventSubscriber",
    "Subscription",
    
    # Dispatcher
    "EventDispatcher",
    
    # Registry
    "EventRegistry",
    
    # Handlers
    "UserCreatedHandler",
    "ProjectCreatedHandler",
    "ChatRequestedHandler",
    "AgentStartedHandler",
    "TaskCompletedHandler",
    "DeploymentFinishedHandler",
    
    # Middleware
    "LoggingMiddleware",
    "MetricsMiddleware",
    "ExceptionMiddleware",
    "ValidationMiddleware",
    
    # Queue
    "EventQueue",
    "PriorityEventQueue",
    "DelayedEventQueue",
    "BatchEventQueue",
    
    # Retry
    "RetryPolicy",
    "ExponentialBackoffRetry",
    "RetryContext",
    
    # Dead Letter
    "DeadLetterQueue",
    "DeadLetterEntry",
    
    # Serializer
    "EventSerializer",
    "JSONEventSerializer",
    
    # Metrics
    "EventMetrics",
    "MetricsCollector",
    
    # Exceptions
    "EventError",
    "EventNotFoundError",
    "DuplicateSubscriberError",
    "HandlerExecutionError",
    "SerializationError",
    "RetryExceededError",
    "DeadLetterError",
    "InvalidEventError",
    "PublisherError",
    "SubscriberError",
]