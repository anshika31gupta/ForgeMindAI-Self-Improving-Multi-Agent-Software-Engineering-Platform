# app/logging/formatter.py
import json
import logging
from datetime import datetime, timezone
from typing import Dict, Any, Optional
from .config import LogConfig


class JSONFormatter(logging.Formatter):
    def __init__(self, config: LogConfig):
        self.config = config
        super().__init__()

    def format(self, record: logging.LogRecord) -> str:
        log_entry: Dict[str, Any] = {
            "timestamp": self._format_timestamp(record.created),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "module": record.module,
            "function": record.funcName,
            "line": record.lineno,
            "process": record.process,
            "thread": record.thread,
        }

        if record.exc_info:
            log_entry["exception"] = self.formatException(record.exc_info)

        if hasattr(record, "correlation_id") and record.correlation_id:
            log_entry["correlation_id"] = record.correlation_id

        if hasattr(record, "request_id") and record.request_id:
            log_entry["request_id"] = record.request_id

        if hasattr(record, "extra") and isinstance(record.extra, dict):
            for key, value in record.extra.items():
                if key not in log_entry:
                    log_entry[key] = value

        log_entry.update(self.config.extra_fields)

        if self.config.production_mode:
            return json.dumps(
                log_entry,
                ensure_ascii=self.config.json_ensure_ascii,
                indent=self.config.json_indent,
                default=str,
            )
        return json.dumps(
            log_entry,
            ensure_ascii=False,
            indent=2 if self.config.json_indent is None else self.config.json_indent,
            default=str,
        )

    def _format_timestamp(self, timestamp: float) -> str:
        dt = datetime.fromtimestamp(timestamp, tz=timezone.utc)
        return dt.strftime(self.config.timestamp_format)


class ConsoleFormatter(logging.Formatter):
    COLORS = {
        "DEBUG": "\033[36m",
        "INFO": "\033[32m",
        "WARNING": "\033[33m",
        "ERROR": "\033[31m",
        "CRITICAL": "\033[35m",
        "RESET": "\033[0m",
        "TIMESTAMP": "\033[90m",
        "NAME": "\033[94m",
        "MESSAGE": "\033[0m",
    }

    def __init__(self, config: LogConfig):
        self.config = config
        super().__init__()

    def format(self, record: logging.LogRecord) -> str:
        if self.config.console_colors:
            return self._format_colored(record)
        return self._format_plain(record)

    def _format_colored(self, record: logging.LogRecord) -> str:
        timestamp = self._format_timestamp(record.created)
        level_color = self.COLORS.get(record.levelname, "")
        reset = self.COLORS["RESET"]

        parts = [
            f"{self.COLORS['TIMESTAMP']}{timestamp}{reset}",
            f"{level_color}{record.levelname:8}{reset}",
            f"{self.COLORS['NAME']}{record.name}{reset}",
            f"{self.COLORS['MESSAGE']}{record.getMessage()}{reset}",
        ]

        if hasattr(record, "correlation_id") and record.correlation_id:
            parts.append(f"[correlation_id={record.correlation_id}]")

        if hasattr(record, "request_id") and record.request_id:
            parts.append(f"[request_id={record.request_id}]")

        if hasattr(record, "extra") and isinstance(record.extra, dict):
            for key, value in record.extra.items():
                parts.append(f"[{key}={value}]")

        if record.exc_info:
            parts.append(f"\n{self.formatException(record.exc_info)}")

        return " ".join(parts)

    def _format_plain(self, record: logging.LogRecord) -> str:
        timestamp = self._format_timestamp(record.created)
        parts = [
            timestamp,
            f"{record.levelname:8}",
            record.name,
            record.getMessage(),
        ]

        if hasattr(record, "correlation_id") and record.correlation_id:
            parts.append(f"[correlation_id={record.correlation_id}]")

        if hasattr(record, "request_id") and record.request_id:
            parts.append(f"[request_id={record.request_id}]")

        if hasattr(record, "extra") and isinstance(record.extra, dict):
            for key, value in record.extra.items():
                parts.append(f"[{key}={value}]")

        if record.exc_info:
            parts.append(f"\n{self.formatException(record.exc_info)}")

        return " ".join(parts)

    def _format_timestamp(self, timestamp: float) -> str:
        dt = datetime.fromtimestamp(timestamp, tz=timezone.utc)
        return dt.strftime(self.config.timestamp_format)