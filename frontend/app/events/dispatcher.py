"""
Async Event Dispatcher / Event Bus.

Manages event subscriptions, handles routing, and processes handlers
asynchronously with exponential backoff retries and robust exception logging.
"""

import asyncio
from collections import defaultdict
from typing import Dict, List, Set, Any
import structlog
from app.events.event_types import Event
from app.events.subscriber import EventSubscriber

logger = structlog.get_logger("app.events.dispatcher")


class EventDispatcher:
    """
    Core Async Event Bus / Dispatcher.
    
    Provides thread-safe registration, routing, dispatching,
    and automatic retries for async event subscriptions.
    """

    def __init__(self) -> None:
        # Map event type strings to a list of subscribers
        self._subscribers: Dict[str, List[EventSubscriber]] = defaultdict(list)
        # Lock to ensure concurrent operations on subscription maps are safe
        self._lock = asyncio.Lock()

    async def subscribe(self, event_type: str, subscriber: EventSubscriber) -> None:
        """Register a subscriber for a specific event type."""
        async with self._lock:
            if subscriber not in self._subscribers[event_type]:
                self._subscribers[event_type].append(subscriber)
                logger.info(
                    "Subscribed handler to event type",
                    event_type=event_type,
                    subscriber=subscriber.__class__.__name__
                )

    async def unsubscribe(self, event_type: str, subscriber: EventSubscriber) -> None:
        """Unsubscribe a registered handler from an event type."""
        async with self._lock:
            if event_type in self._subscribers:
                try:
                    self._subscribers[event_type].remove(subscriber)
                    logger.info(
                        "Unsubscribed handler from event type",
                        event_type=event_type,
                        subscriber=subscriber.__class__.__name__
                    )
                except ValueError:
                    logger.warning(
                        "Subscriber was not active for event type",
                        event_type=event_type,
                        subscriber=subscriber.__class__.__name__
                    )

    async def dispatch(
        self, 
        event: Event, 
        max_retries: int = 3, 
        initial_backoff: float = 1.0, 
        backoff_factor: float = 2.0
    ) -> None:
        """
        Dispatches an event asynchronously to all matching subscribers.
        
        Runs subscribers concurrently. If a subscriber fails, it retries with
        exponential backoff up to the limit. Does not block other subscribers on failure.
        """
        event_type = event.event_type
        async with self._lock:
            subscribers = list(self._subscribers.get(event_type, []))

        if not subscribers:
            logger.debug("No subscribers found for event", event_type=event_type, event_id=str(event.event_id))
            return

        logger.info(
            "Dispatching event to subscribers",
            event_type=event_type,
            subscriber_count=len(subscribers),
            event_id=str(event.event_id)
        )

        # Dispatch concurrently to all active subscribers
        tasks = [
            self._dispatch_to_subscriber_with_retry(
                subscriber, event, max_retries, initial_backoff, backoff_factor
            )
            for subscriber in subscribers
        ]
        await asyncio.gather(*tasks, return_exceptions=True)

    async def _dispatch_to_subscriber_with_retry(
        self,
        subscriber: EventSubscriber,
        event: Event,
        max_retries: int,
        initial_backoff: float,
        backoff_factor: float
    ) -> None:
        """Invokes a handler, executing exponential backoff retries if exceptions occur."""
        backoff = initial_backoff
        for attempt in range(1, max_retries + 2):
            try:
                await subscriber.handle(event)
                logger.debug(
                    "Event handled successfully",
                    event_id=str(event.event_id),
                    subscriber=subscriber.__class__.__name__,
                    attempt=attempt
                )
                return
            except Exception as exc:
                if attempt <= max_retries:
                    logger.warning(
                        "Subscriber execution failed. Retrying...",
                        event_id=str(event.event_id),
                        subscriber=subscriber.__class__.__name__,
                        attempt=attempt,
                        next_retry_delay=backoff,
                        error=str(exc)
                    )
                    await asyncio.sleep(backoff)
                    backoff *= backoff_factor
                else:
                    logger.error(
                        "Subscriber execution failed and reached max retries. Dropping event.",
                        event_id=str(event.event_id),
                        subscriber=subscriber.__class__.__name__,
                        error=str(exc)
                    )
                    raise exc


# Core system global singleton instance for in-memory event bus routing
_global_bus = EventDispatcher()


def get_global_bus() -> EventDispatcher:
    """Access the global single-node event bus dispatcher instance."""
    return _global_bus
