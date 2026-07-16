"""
Subscriber definition and protocols for domain events.
"""

from abc import ABC, abstractmethod
from typing import Callable, Awaitable, Any
from app.events.event_types import Event


class EventSubscriber(ABC):
    """
    Abstract interface for subscribing to and handling domain events.
    """

    @abstractmethod
    async def handle(self, event: Event) -> None:
        """
        Process the domain event asynchronously.
        
        Must be idempotent in production setups.
        """
        pass


class FunctionSubscriber(EventSubscriber):
    """
    Wraps an async callback function as an EventSubscriber instance.
    """

    def __init__(self, callback: Callable[[Event], Awaitable[Any]]) -> None:
        self._callback = callback

    async def handle(self, event: Event) -> None:
        await self._callback(event)
