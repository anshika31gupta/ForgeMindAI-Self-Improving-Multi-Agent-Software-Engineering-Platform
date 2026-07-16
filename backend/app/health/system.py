# app/health/system.py
import psutil
import os
import time
from typing import Dict, Any
from .response import ComponentHealth, ServiceStatus


class SystemHealthCheck:
    def __init__(
        self,
        cpu_threshold: float = 80.0,
        memory_threshold: float = 85.0,
        disk_threshold: float = 85.0,
    ):
        self.cpu_threshold = cpu_threshold
        self.memory_threshold = memory_threshold
        self.disk_threshold = disk_threshold

    async def check(self) -> ComponentHealth:
        details: Dict[str, Any] = {}
        status = ServiceStatus.HEALTHY
        message = "System is healthy"
        warnings = []
        start_time = time.time()

        try:
            # CPU
            cpu_percent = psutil.cpu_percent(interval=0.5)
            cpu_count = psutil.cpu_count()
            cpu_freq = psutil.cpu_freq()
            
            details["cpu"] = {
                "percent": round(cpu_percent, 2),
                "cores": cpu_count,
                "frequency_mhz": round(cpu_freq.current, 2) if cpu_freq else None,
                "frequency_max_mhz": round(cpu_freq.max, 2) if cpu_freq else None,
            }
            
            if cpu_percent > self.cpu_threshold:
                warnings.append(f"CPU usage at {cpu_percent:.2f}% exceeds threshold")
                status = ServiceStatus.DEGRADED

            # Memory
            mem = psutil.virtual_memory()
            mem_percent = mem.percent
            
            details["memory"] = {
                "total_gb": round(mem.total / (1024**3), 2),
                "available_gb": round(mem.available / (1024**3), 2),
                "used_gb": round(mem.used / (1024**3), 2),
                "percent": round(mem_percent, 2),
                "swap_total_gb": round(psutil.swap_memory().total / (1024**3), 2),
                "swap_used_gb": round(psutil.swap_memory().used / (1024**3), 2),
            }
            
            if mem_percent > self.memory_threshold:
                warnings.append(f"Memory usage at {mem_percent:.2f}% exceeds threshold")
                status = ServiceStatus.DEGRADED

            # Disk
            disk = psutil.disk_usage("/")
            disk_percent = disk.percent
            
            details["disk"] = {
                "total_gb": round(disk.total / (1024**3), 2),
                "used_gb": round(disk.used / (1024**3), 2),
                "free_gb": round(disk.free / (1024**3), 2),
                "percent": round(disk_percent, 2),
                "io_counters": {
                    "read_bytes_mb": round(psutil.disk_io_counters().read_bytes / (1024**2), 2) if psutil.disk_io_counters() else 0,
                    "write_bytes_mb": round(psutil.disk_io_counters().write_bytes / (1024**2), 2) if psutil.disk_io_counters() else 0,
                }
            }
            
            if disk_percent > self.disk_threshold:
                warnings.append(f"Disk usage at {disk_percent:.2f}% exceeds threshold")
                status = ServiceStatus.DEGRADED

            # Network
            net = psutil.net_io_counters()
            details["network"] = {
                "bytes_sent_mb": round(net.bytes_sent / (1024**2), 2),
                "bytes_recv_mb": round(net.bytes_recv / (1024**2), 2),
                "packets_sent": net.packets_sent,
                "packets_recv": net.packets_recv,
                "errin": net.errin,
                "errout": net.errout,
                "dropin": net.dropin,
                "dropout": net.dropout,
            }

            # Process information
            process = psutil.Process(os.getpid())
            details["process"] = {
                "pid": process.pid,
                "memory_mb": round(process.memory_info().rss / (1024**2), 2),
                "cpu_percent": round(process.cpu_percent(interval=0.1), 2),
                "threads": process.num_threads(),
                "open_files": len(process.open_files()),
                "connections": len(process.connections()),
                "create_time": process.create_time(),
                "status": process.status(),
            }

            # System info
            details["system"] = {
                "hostname": os.uname().nodename,
                "os": f"{os.uname().sysname} {os.uname().release}",
                "architecture": os.uname().machine,
                "boot_time": psutil.boot_time(),
                "uptime_seconds": time.time() - psutil.boot_time(),
                "uptime_days": round((time.time() - psutil.boot_time()) / 86400, 2),
                "process_count": len(psutil.pids()),
                "load_avg": psutil.getloadavg(),
            }

            # Check overall system health
            if status == ServiceStatus.DEGRADED:
                message = "System is degraded: " + "; ".join(warnings)
            else:
                details["status"] = "all systems nominal"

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
                message=f"System check failed: {str(e)}",
                details={"error": str(e)},
                duration_ms=round(duration, 2),
            )