"""Application Configuration Management.

Manages configuration using Pydantic Settings with environment variable support.
This centralizes all configuration in one location for easy management.

Configuration Priority:
1. Environment variables (highest)
2. .env file
3. Default values (lowest)

Why Pydantic Settings:
1. Type Safety: All settings are type-checked
2. Validation: Settings are validated at startup
3. Environment: Automatic environment variable mapping
4. Secrets: Support for sensitive values
5. Documentation: Self-documenting configuration
"""

from functools import lru_cache
from typing import Optional

from pydantic import Field
from pydantic_settings import BaseSettings

# Application constants
APP_NAME = "ForgeMind AI Backend"
APP_VERSION = "0.1.0"
API_VERSION = "0.1.0"


class Settings(BaseSettings):
    """Application settings.

    All settings can be overridden using environment variables.
    Environment variables should be prefixed with "FORGEMIND_".

    Example:
        FORGEMIND_ENVIRONMENT=production python -m app.main
    """

    # Application
    app_name: str = Field(default=APP_NAME, description="Application name")
    app_version: str = Field(default=APP_VERSION, description="Application version")
    api_version: str = Field(default=API_VERSION, description="API version")

    # Environment
    environment: str = Field(
        default="development",
        description="Environment: development, staging, production",
    )
    debug: bool = Field(default=True, description="Debug mode enabled")

    # Server
    host: str = Field(default="0.0.0.0", description="Server host")
    port: int = Field(default=8000, description="Server port")
    workers: int = Field(default=1, description="Number of worker processes")

    # API
    api_prefix: str = Field(default="/api/v1", description="API prefix")
    docs_enabled: bool = Field(default=True, description="Enable API documentation")

    # CORS
    cors_origins: list[str] = Field(
        default=["*"],
        description="Allowed CORS origins",
    )
    cors_credentials: bool = Field(
        default=True,
        description="Allow credentials in CORS",
    )

    # Logging
    log_level: str = Field(
        default="INFO",
        description="Log level: DEBUG, INFO, WARNING, ERROR, CRITICAL",
    )
    log_format: str = Field(
        default="json",
        description="Log format: json, console",
    )

    # OpenTelemetry
    otel_enabled: bool = Field(
        default=False,
        description="Enable OpenTelemetry tracing",
    )
    otel_service_name: str = Field(
        default="forgemind-backend",
        description="OpenTelemetry service name",
    )
    otel_endpoint: Optional[str] = Field(
        default=None,
        description="OpenTelemetry collector endpoint",
    )

    class Config:
        """Pydantic configuration."""

        env_prefix = "FORGEMIND_"
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = False


@lru_cache()
def get_settings() -> Settings:
    """Get cached settings instance.

    Uses lru_cache to ensure settings are loaded only once.
    This is thread-safe and efficient for production use.

    Returns:
        Settings: Application configuration instance.
    """
    return Settings()