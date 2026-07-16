"""Pydantic Response Models for API Responses.

All API responses use these schemas to ensure consistent formatting
across all endpoints. This provides:
1. Type Safety: All responses are validated at runtime
2. Documentation: OpenAPI schemas generated automatically
3. Serialization: FastAPI handles JSON conversion
4. Consistency: Same response structure across endpoints

Why Pydantic v2:
1. Performance: ~50% faster than v1
2. Type Safety: Better integration with Python type hints
3. Validation: Improved error messages and strict mode
4. Serialization: Faster JSON serialization with custom encoders
"""

from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field

from app.config import API_VERSION, APP_NAME, APP_VERSION


class BaseResponse(BaseModel):
    """Base response model for all API responses.

    All responses should inherit from this to ensure consistent
    fields across the API.

    Attributes:
        status: Response status (success, error, warning)
        message: Human-readable message (optional)
        timestamp: ISO-8601 timestamp of the response
    """
    status: str = Field(
        default="success",
        description="Response status: success, error, warning",
        examples=["success"],
    )
    message: Optional[str] = Field(
        None,
        description="Optional human-readable message",
    )
    timestamp: str = Field(
        default_factory=lambda: __import__("datetime").datetime.now().isoformat(),
        description="ISO-8601 timestamp of the response",
    )


class HealthResponse(BaseResponse):
    """Health check response model.

    Provides comprehensive health status information including
    individual service checks.

    Attributes:
        service: Name of the service
        version: API version
        checks: Dictionary of health checks for dependencies
    """
    service: str = Field(
        default=APP_NAME,
        description="Service name",
        examples=["ForgeMind AI Backend"],
    )
    version: str = Field(
        default=API_VERSION,
        description="API version",
        examples=["0.1.0"],
    )
    checks: Optional[Dict[str, Any]] = Field(
        None,
        description="Detailed health checks for dependencies",
        examples=[{
            "database": {"status": "healthy"},
            "cache": {"status": "healthy"},
        }],
    )


class VersionResponse(BaseModel):
    """Version information response model.

    Provides detailed deployment version information for
    debugging and verification.

    Attributes:
        version: API version (semver)
        build_time: ISO-8601 timestamp of the build
        commit: Git commit hash
        branch: Git branch name
        environment: Current environment (development, staging, production)
    """
    version: str = Field(
        default=API_VERSION,
        description="API version following semantic versioning",
        examples=["0.1.0"],
    )
    build_time: str = Field(
        description="ISO-8601 timestamp of the build",
        examples=["2024-01-15T10:30:00Z"],
    )
    commit: str = Field(
        default="development",
        description="Git commit hash",
        examples=["abc123def456"],
    )
    branch: str = Field(
        default="main",
        description="Git branch name",
        examples=["main", "develop"],
    )
    environment: str = Field(
        description="Deployment environment",
        examples=["development", "staging", "production"],
    )