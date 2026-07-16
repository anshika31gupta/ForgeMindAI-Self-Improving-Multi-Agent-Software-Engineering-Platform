# app/health/redis.py
import os
from typing import Optional, Dict, Any
import redis.asyncio as redis
from redis.exceptions import RedisError
import time
from .response import ComponentHealth, ServiceStatus


class RedisHealthCheck:
    def __init__(
        self,
        url: Optional[str] = None,
        host: Optional[str] = None,
        port: Optional[int] = None,
        password: Optional[str] = None,
        db: Optional[int] = None,
        timeout: int = 3,
    ):
        self.url = url or os.getenv("REDIS_URL")
        self.host = host or os.getenv("REDIS_HOST", "localhost")
        self.port = port or int(os.getenv("REDIS_PORT", 6379))
        self.password = password or os.getenv("REDIS_PASSWORD", "")
        self.db = db or int(os.getenv("REDIS_DB", 0))
        self.timeout = timeout
        self._client: Optional[redis.Redis] = None

    async def check(self) -> ComponentHealth:
        details: Dict[str, Any] = {}
        status = ServiceStatus.HEALTHY
        message = "Redis is healthy"
        start_time = time.time()

        try:
            client = await self._get_client()
            
            # Ping test
            pong = await client.ping()
            details["ping"] = str(pong)
            
            # Get info
            info = await client.info()
            details["redis_version"] = info.get("redis_version", "unknown")
            details["used_memory_human"] = info.get("used_memory_human", "0")
            details["total_connections_received"] = info.get("total_connections_received", 0)
            details["total_commands_processed"] = info.get("total_commands_processed", 0)
            details["connected_clients"] = info.get("connected_clients", 0)
            
            # Check memory usage
            used_memory = info.get("used_memory", 0)
            max_memory = info.get("maxmemory", 0)
            if max_memory and max_memory > 0:
                memory_usage_percent = (used_memory / max_memory) * 100
                details["memory_usage_percent"] = round(memory_usage_percent, 2)
                
                if memory_usage_percent > 85:
                    status = ServiceStatus.DEGRADED
                    message = "Redis memory usage is high"
                    details["warning"] = f"Memory usage at {memory_usage_percent:.2f}%"
            
            # Check keyspace
            keyspace = info.get("db0", {})
            if isinstance(keyspace, dict):
                keys = keyspace.get("keys", 0)
                expires = keyspace.get("expires", 0)
                details["keys"] = keys
                details["expires"] = expires
                if keys > 1000000:
                    status = ServiceStatus.DEGRADED
                    message = "Large number of keys in Redis"
                    details["warning"] = f"{keys} keys in database 0"
            
            # Check uptime
            uptime = info.get("uptime_in_seconds", 0)
            details["uptime_seconds"] = uptime
            details["uptime_days"] = round(uptime / 86400, 2)
            
            # Check persistence
            rdb_last_save_time = info.get("rdb_last_save_time", 0)
            rdb_last_bgsave_status = info.get("rdb_last_bgsave_status", "unknown")
            details["rdb_last_save_time"] = rdb_last_save_time
            details["rdb_last_bgsave_status"] = rdb_last_bgsave_status
            
            if rdb_last_bgsave_status != "ok":
                status = ServiceStatus.DEGRADED
                message = "Redis RDB persistence issue"
                details["warning"] = f"RDB last save status: {rdb_last_bgsave_status}"
            
            duration = (time.time() - start_time) * 1000
            
            return ComponentHealth(
                status=status,
                message=message,
                details=details,
                duration_ms=round(duration, 2),
            )
            
        except RedisError as e:
            duration = (time.time() - start_time) * 1000
            return ComponentHealth(
                status=ServiceStatus.UNHEALTHY,
                message=f"Redis check failed: {str(e)}",
                details={"error": str(e), "host": self.host, "port": self.port},
                duration_ms=round(duration, 2),
            )
        except Exception as e:
            duration = (time.time() - start_time) * 1000
            return ComponentHealth(
                status=ServiceStatus.UNHEALTHY,
                message=f"Redis check failed: {str(e)}",
                details={"error": str(e)},
                duration_ms=round(duration, 2),
            )

    async def _get_client(self) -> redis.Redis:
        if self._client is None:
            if self.url:
                self._client = redis.from_url(
                    self.url,
                    decode_responses=True,
                    socket_timeout=self.timeout,
                    socket_connect_timeout=self.timeout,
                )
            else:
                self._client = redis.Redis(
                    host=self.host,
                    port=self.port,
                    password=self.password,
                    db=self.db,
                    decode_responses=True,
                    socket_timeout=self.timeout,
                    socket_connect_timeout=self.timeout,
                )
        return self._client

    async def close(self):
        if self._client:
            await self._client.close()