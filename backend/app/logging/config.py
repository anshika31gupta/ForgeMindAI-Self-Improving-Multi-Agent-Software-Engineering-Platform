# app/logging/config.py
from dataclasses import dataclass, field
from enum import Enum
from typing import Optional, Dict, Any


class LogLevel(str, Enum):
    DEBUG = "DEBUG"
    INFO = "INFO"
    WARNING = "WARNING"
    ERROR = "ERROR"
    CRITICAL = "CRITICAL"


class LogFormat(str, Enum):
    JSON = "json"
    CONSOLE = "console"


@dataclass
class LogConfig:
    level: LogLevel = LogLevel.INFO
    format: LogFormat = LogFormat.JSON
    console_colors: bool = True
    json_indent: Optional[int] = None
    json_ensure_ascii: bool = False
    timestamp_format: str = "%Y-%m-%dT%H:%M:%S.%fZ"
    correlation_id_header: str = "X-Correlation-ID"
    request_id_header: str = "X-Request-ID"
    extra_fields: Dict[str, Any] = field(default_factory=dict)
    production_mode: bool = True

    def to_dict(self) -> Dict[str, Any]:
        return {
            "level": self.level.value,
            "format": self.format.value,
            "console_colors": self.console_colors,
            "json_indent": self.json_indent,
            "json_ensure_ascii": self.json_ensure_ascii,
            "timestamp_format": self.timestamp_format,
            "correlation_id_header": self.correlation_id_header,
            "request_id_header": self.request_id_header,
            "extra_fields": self.extra_fields,
            "production_mode": self.production_mode,
        }