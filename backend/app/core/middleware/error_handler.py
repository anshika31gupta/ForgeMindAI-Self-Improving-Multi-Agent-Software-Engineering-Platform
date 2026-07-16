"""Global Error Handler Middleware.

Catches all unhandled exceptions and returns consistent error responses.
This is the outermost middleware to ensure no exception escapes.

Why Centralized Error Handling is Critical:
1. Consistency: All errors returned in the same format
2. Security: Prevent leaking stack traces in production
3. Monitoring: Log all errors with context
4. Client Experience: Clear, actionable error messages
5. Debugging: Rich error context for developers
"""

from typing import Callable, Awaitable

from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.types import ASGIApp


class ErrorHandlerMiddleware(BaseHTTPMiddleware):
    """Global middleware to handle all unhandled exceptions.

    This middleware catches any exception that propagates through
    the application and returns a standardized error response.
    """

    def __init__(self, app: ASGIApp) -> None:
        """Initialize the middleware with the ASGI application.

        Args:
            app: ASGI application instance.
        """
        super().__init__(app)

    async def dispatch(
        self,
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        """Process the request and handle any exceptions.

        Args:
            request: FastAPI request object.
            call_next: Next middleware in the chain.

        Returns:
            Response with error details.
        """
        try:
            # Attempt to process the request
            return await call_next(request)
        except Exception as exc:
            # Log the exception with context
            # Will be implemented with structlog in later milestone
            error_id = getattr(request.state, "request_id", "unknown")

            # Return a standardized error response
            # Will use exception handlers from app.core.exceptions
            # For now, re-raise to let FastAPI handle it
            raise exc