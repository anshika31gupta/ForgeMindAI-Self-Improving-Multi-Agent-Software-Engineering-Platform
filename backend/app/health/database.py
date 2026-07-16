# app/health/database.py
import os
from typing import Optional, Dict, Any
import asyncpg
import time
from .response import ComponentHealth, ServiceStatus


class DatabaseHealthCheck:
    def __init__(
        self,
        dsn: Optional[str] = None,
        host: Optional[str] = None,
        port: Optional[int] = None,
        database: Optional[str] = None,
        user: Optional[str] = None,
        password: Optional[str] = None,
        timeout: int = 5,
    ):
        self.dsn = dsn or os.getenv("DATABASE_URL")
        self.host = host or os.getenv("DB_HOST", "localhost")
        self.port = port or int(os.getenv("DB_PORT", 5432))
        self.database = database or os.getenv("DB_NAME", "postgres")
        self.user = user or os.getenv("DB_USER", "postgres")
        self.password = password or os.getenv("DB_PASSWORD", "")
        self.timeout = timeout
        self._pool: Optional[asyncpg.Pool] = None

    async def check(self) -> ComponentHealth:
        details: Dict[str, Any] = {}
        status = ServiceStatus.HEALTHY
        message = "Database is healthy"
        start_time = time.time()

        try:
            conn = await self._get_connection()
            
            # Check connection
            await conn.execute("SELECT 1")
            details["connection"] = "successful"
            
            # Check version
            version = await conn.fetchval("SELECT version()")
            details["version"] = version.split()[1] if version else "unknown"
            
            # Check active connections
            active_conns = await conn.fetchval(
                "SELECT count(*) FROM pg_stat_activity WHERE state = 'active'"
            )
            details["active_connections"] = active_conns
            
            # Check database size
            size = await conn.fetchval(
                "SELECT pg_database_size(current_database())"
            )
            details["database_size_mb"] = round(size / (1024 * 1024), 2)
            
            # Check table count
            table_count = await conn.fetchval(
                "SELECT count(*) FROM information_schema.tables WHERE table_schema = 'public'"
            )
            details["table_count"] = table_count
            
            # Check transaction isolation
            isolation = await conn.fetchval("SHOW transaction_isolation")
            details["isolation_level"] = isolation
            
            await conn.close()
            
            # Check if database is getting too large
            if details.get("database_size_mb", 0) > 10000:
                status = ServiceStatus.DEGRADED
                message = "Database size exceeds 10GB"
                details["warning"] = "Database size is large, consider archiving"
            
            # Check if too many active connections
            if details.get("active_connections", 0) > 100:
                status = ServiceStatus.DEGRADED
                message = "High number of active connections"
                details["warning"] = "Active connections exceed 100"
            
            duration = (time.time() - start_time) * 1000
            
            return ComponentHealth(
                status=status,
                message=message,
                details=details,
                duration_ms=round(duration, 2),
            )
            
        except Exception as e:
            duration = (time.time() - start_time) * 1000
            return ComponentHealth(
                status=ServiceStatus.UNHEALTHY,
                message=f"Database check failed: {str(e)}",
                details={"error": str(e), "host": self.host, "database": self.database},
                duration_ms=round(duration, 2),
            )

    async def _get_connection(self):
        if self.dsn:
            return await asyncpg.connect(self.dsn, timeout=self.timeout)
        else:
            return await asyncpg.connect(
                host=self.host,
                port=self.port,
                database=self.database,
                user=self.user,
                password=self.password,
                timeout=self.timeout,
            )

    async def close(self):
        if self._pool:
            await self._pool.close()