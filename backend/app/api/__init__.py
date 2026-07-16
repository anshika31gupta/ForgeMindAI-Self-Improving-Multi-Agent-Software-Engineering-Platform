"""API Package for ForgeMind AI Backend.

Contains all API routes, routers, and versioned endpoints.
"""

from app.api.routers import register_routers

__all__ = ["register_routers"]