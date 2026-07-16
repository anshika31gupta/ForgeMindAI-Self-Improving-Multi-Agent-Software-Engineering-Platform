"""Database Naming Conventions.

Defines consistent naming conventions for all database objects:
- Tables
- Columns
- Indexes
- Foreign Keys
- Unique Constraints
- Check Constraints
- Primary Keys

Why Naming Conventions Matter:
1. Consistency: All objects follow the same pattern
2. Discoverability: Easy to find related objects
3. Automation: Alembic can generate predictable names
4. Maintenance: Clear understanding of object relationships
5. Scalability: Prevents naming conflicts at scale
"""

from typing import Dict, Any

# SQLAlchemy naming convention
# These conventions are used by Alembic for migration generation
naming_convention: Dict[str, str] = {
    # Primary key constraint
    "pk": "pk_%(table_name)s",
    
    # Foreign key constraint
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    
    # Unique constraint
    "uq": "uq_%(table_name)s_%(column_0_name)s",
    
    # Check constraint
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    
    # Index
    "ix": "ix_%(table_name)s_%(column_0_name)s",
}

# Table naming standards
TABLE_NAMING = {
    # Singular table names for domain entities
    "singular": True,
    
    # Prefix for system tables
    "system_prefix": "sys_",
    
    # Suffix for join tables
    "join_suffix": "_join",
    
    # Suffix for audit tables
    "audit_suffix": "_audit",
}

# Column naming standards
COLUMN_NAMING = {
    # Primary key column name
    "primary_key": "id",
    
    # Foreign key suffix
    "foreign_key_suffix": "_id",
    
    # Timestamp column names
    "created_at": "created_at",
    "updated_at": "updated_at",
    "deleted_at": "deleted_at",
    
    # Version column for optimistic locking
    "version": "version",
}

# Index naming standards
INDEX_NAMING = {
    # Prefix for foreign key indexes
    "fk_index_prefix": "idx_fk_",
    
    # Prefix for functional indexes
    "functional_prefix": "idx_func_",
    
    # Prefix for partial indexes
    "partial_prefix": "idx_partial_",
}

# Constraint naming standards
CONSTRAINT_NAMING = {
    # Foreign key constraint prefix
    "fk_prefix": "fk_",
    
    # Unique constraint prefix
    "unique_prefix": "uq_",
    
    # Check constraint prefix
    "check_prefix": "ck_",
}