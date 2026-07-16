"""Request ID Middleware.

Generates and validates request IDs for distributed tracing and logging.
Every request receives a unique ID that propagates through the system.

Why Request IDs are Critical:
1. Distributed Tracing: Correlate logs across services
2. Debugging: Track a request through the entire system
3. Performance: Identify slow requests by ID
4. Support: Users can provide request IDs for support tickets
5. Observability: Correlate metrics with specific requests
"""

import uuid
from typing import Callable, Awaitable

from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.types import ASGIApp

REQUEST_ID_HEADER = "X-Request-ID"


class RequestIDMiddleware(BaseHTTPMiddleware):
    """Middleware to generate and propagate request IDs.

    This middleware ensures every request has a unique ID that is:
    1. Generated if not provided in the request header
    2. Added to the response header for client correlation
    3. Available in the request state for logging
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
        """Process the request and add request ID.

        Args:
            request: FastAPI request object.
            call_next: Next middleware in the chain.

        Returns:
            Response with request ID header.
        """
        # Get or generate request ID
        request_id = request.headers.get(REQUEST_ID_HEADER)
        if not request_id:
            request_id = str(uuid.uuid4())

        # Store in request state for logging
        request.state.request_id = request_id

        # Process request
        response = await call_next(request)

        # Add request ID to response headers
        response.headers[REQUEST_ID_HEADER] = request_id

        return response