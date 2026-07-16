"""Exceptions Package.

Contains the exception hierarchy and handlers for the ForgeMind AI Backend.
"""

from app.core.exceptions.base import ConfigurationError, ForgeMindError, NotFoundError, ValidationError

__all__ = [
    "ConfigurationError",
    "ForgeMindError",
    "NotFoundError",
    "ValidationError",
]