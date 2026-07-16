"""Base Exception Classes.

Defines the core exception hierarchy for the ForgeMind AI Backend.
All custom exceptions inherit from these base classes to enable
consistent error handling.

Why Centralized Exception Handling is Required:
1. Consistency: All errors follow the same format
2. Flexibility: Easy to add new error types
3. Middleware Integration: Single place for error handling logic
4. Client Experience: Predictable error responses
5. Monitoring: Consistent error categorization
6. Development: Clear error hierarchy for debugging
"""

from typing import Any, Dict, Optional


class ForgeMindError(Exception):
    """Base exception for all ForgeMind AI errors.

    All custom exceptions should inherit from this class.
    Provides consistent error handling and logging.

    Attributes:
        message: Human-readable error message
        code: Error code for client-side handling
        details: Additional error context
        status_code: HTTP status code for the response
    """

    def __init__(
        self,
        message: str = "An error occurred",
        code: str = "INTERNAL_ERROR",
        details: Optional[Dict[str, Any]] = None,
        status_code: int = 500,
    ) -> None:
        """Initialize the exception.

        Args:
            message: Human-readable error message.
            code: Error code for client-side handling.
            details: Additional error context.
            status_code: HTTP status code.
        """
        self.message = message
        self.code = code
        self.details = details or {}
        self.status_code = status_code
        super().__init__(message)


class ConfigurationError(ForgeMindError):
    """Raised when configuration is invalid or missing."""

    def __init__(
        self,
        message: str = "Configuration error",
        details: Optional[Dict[str, Any]] = None,
    ) -> None:
        super().__init__(
            message=message,
            code="CONFIGURATION_ERROR",
            details=details,
            status_code=500,
        )


class ValidationError(ForgeMindError):
    """Raised when validation fails."""

    def __init__(
        self,
        message: str = "Validation failed",
        details: Optional[Dict[str, Any]] = None,
    ) -> None:
        super().__init__(
            message=message,
            code="VALIDATION_ERROR",
            details=details,
            status_code=400,
        )


class NotFoundError(ForgeMindError):
    """Raised when a resource is not found."""

    def __init__(
        self,
        message: str = "Resource not found",
        details: Optional[Dict[str, Any]] = None,
    ) -> None:
        super().__init__(
            message=message,
            code="NOT_FOUND",
            details=details,
            status_code=404,
        )