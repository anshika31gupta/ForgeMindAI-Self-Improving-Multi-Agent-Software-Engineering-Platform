"""Version Endpoints.

Provides deployment version information for the ForgeMind AI Backend.
This is critical for:
1. Deployment verification
2. Rollback detection
3. API compatibility checking
4. Debugging and support
"""

from datetime import datetime
from typing import Optional

from fastapi import APIRouter

from app.schemas.responses import VersionResponse

router = APIRouter()


@router.get(
    "/",
    response_model=VersionResponse,
    summary="Get version information",
    description="Returns the current version of the API with build metadata.",
)
async def get_version() -> VersionResponse:
    """Get the current API version with build metadata.

    Returns:
        VersionResponse: Version information including API version,
                        build time, and git commit hash.
    """
    return VersionResponse(
        version="0.1.0",
        build_time=datetime.now().isoformat(),
        commit="development",  # Will be injected from build process
        branch="main",  # Will be injected from build process
        environment="development",  # Will be set from config
    )