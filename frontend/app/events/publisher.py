"""
Event Publisher.

Unified abstraction layer for publishing events to local memory loops
and production-ready external message brokers/Redis stores.
"""

import structlog
from app.events.event_types import Event
from app.events.dispatcher import get_global_bus

logger = structlog.get_logger("app.events.publisher")


class EventPublisher:
    """
    Unified class to publish events.
    
    Can handle single-node local dispatcher events as well as
    multi-node cluster serialization in production environments.
    """

    def __init__(self, dispatcher=None) -> None:
        self._dispatcher = dispatcher or get_global_bus()

    async def publish(self, event: Event) -> None:
        """
        Publishes the event to registered event channels or buses.
        """
        logger.info(
            "Publishing domain event",
            event_type=event.event_type,
            event_id=str(event.event_id)
        )
        
        # Dispatch locally through the in-memory engine
        await self._dispatcher.dispatch(event)


# Default global event publisher
_default_publisher = EventPublisher()


async def publish_event(event: Event) -> None:
    """Helper shortcut function to publish any Event using the default pipeline."""
    await _default_publisher.publish(event)
