"""Request Timing Middleware.

Measures the duration of each request and adds timing information
to response headers for client-side monitoring.

Why Timing is Important:
1. Performance Monitoring: Track request duration distribution
2. SLA Compliance: Ensure response times meet SLAs
3. Debugging: Identify slow endpoints
4. Client-side: Clients can track their own latency
5. Observability: Metrics for alerting and dashboards
"""

import time
from typing import Callable, Awaitable

from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.types import ASGIApp

TIMING_HEADER = "X-Response-Time"


class TimingMiddleware(BaseHTTPMiddleware):
    """Middleware to measure and add request timing information.

    This middleware measures the total time to process a request and
    adds it to the response headers.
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
        """Process the request and measure duration.

        Args:
            request: FastAPI request object.
            call_next: Next middleware in the chain.

        Returns:
            Response with timing header.
        """
        start_time = time.perf_counter()

        # Process request
        response = await call_next(request)

        # Calculate duration
        duration_ms = (time.perf_counter() - start_time) * 1000

        # Add timing header (in milliseconds)
        response.headers[TIMING_HEADER] = f"{duration_ms:.2f}ms"

        # Store in response state for metrics
        response.state.duration_ms = duration_ms

        return response