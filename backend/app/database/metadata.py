"""SQLAlchemy Metadata Configuration.

Centralizes metadata configuration for all ORM models.
This ensures consistent naming and behavior across all models.

Why Centralized Metadata:
1. Single source of truth for naming conventions
2. Consistent constraint naming across all models
3. Easier migration management
4. Better tooling integration
5. Prevents naming conflicts
"""

from sqlalchemy import MetaData

from .naming import naming_convention

# Create metadata with naming convention
metadata = MetaData(naming_convention=naming_convention)