# app/logging/logger.py
import logging
import sys
import contextvars
from typing import Optional, Dict, Any, Union
from .config import LogConfig, LogLevel, LogFormat
from .formatter import JSONFormatter, ConsoleFormatter


correlation_id_var: contextvars.ContextVar[Optional[str]] = contextvars.ContextVar(
    "correlation_id", default=None
)
request_id_var: contextvars.ContextVar[Optional[str]] = contextvars.ContextVar(
    "request_id", default=None
)


class Logger:
    _instance: Optional["Logger"] = None
    _initialized: bool = False

    def __new__(cls, config: Optional[LogConfig] = None) -> "Logger":
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

    def __init__(self, config: Optional[LogConfig] = None):
        if self._initialized:
            return

        self.config = config or LogConfig()
        self._setup_logging()
        self._initialized = True

    def _setup_logging(self) -> None:
        self._root_logger = logging.getLogger()
        self._root_logger.setLevel(self._get_log_level())

        for handler in self._root_logger.handlers[:]:
            self._root_logger.removeHandler(handler)

        handler = self._create_handler()
        self._root_logger.addHandler(handler)

        self._logger = logging.getLogger("app")

    def _create_handler(self) -> logging.Handler:
        if self.config.format == LogFormat.JSON:
            formatter = JSONFormatter(self.config)
            handler = logging.StreamHandler(sys.stdout)
        else:
            formatter = ConsoleFormatter(self.config)
            handler = logging.StreamHandler(sys.stdout)

        handler.setFormatter(formatter)
        return handler

    def _get_log_level(self) -> int:
        level_map = {
            LogLevel.DEBUG: logging.DEBUG,
            LogLevel.INFO: logging.INFO,
            LogLevel.WARNING: logging.WARNING,
            LogLevel.ERROR: logging.ERROR,
            LogLevel.CRITICAL: logging.CRITICAL,
        }
        return level_map.get(self.config.level, logging.INFO)

    def _prepare_record(
        self,
        message: str,
        extra: Optional[Dict[str, Any]] = None,
        exc_info: Optional[Union[bool, BaseException]] = None,
    ) -> Dict[str, Any]:
        record: Dict[str, Any] = {"message": message}

        if extra:
            record["extra"] = extra

        correlation_id = correlation_id_var.get()
        if correlation_id:
            record["correlation_id"] = correlation_id

        request_id = request_id_var.get()
        if request_id:
            record["request_id"] = request_id

        if exc_info:
            record["exc_info"] = exc_info

        return record

    def debug(
        self,
        message: str,
        extra: Optional[Dict[str, Any]] = None,
        exc_info: Optional[Union[bool, BaseException]] = None,
    ) -> None:
        record = self._prepare_record(message, extra, exc_info)
        self._logger.debug(message, extra=record.get("extra", {}), exc_info=exc_info)

    def info(
        self,
        message: str,
        extra: Optional[Dict[str, Any]] = None,
        exc_info: Optional[Union[bool, BaseException]] = None,
    ) -> None:
        record = self._prepare_record(message, extra, exc_info)
        self._logger.info(message, extra=record.get("extra", {}), exc_info=exc_info)

    def warning(
        self,
        message: str,
        extra: Optional[Dict[str, Any]] = None,
        exc_info: Optional[Union[bool, BaseException]] = None,
    ) -> None:
        record = self._prepare_record(message, extra, exc_info)
        self._logger.warning(message, extra=record.get("extra", {}), exc_info=exc_info)

    def error(
        self,
        message: str,
        extra: Optional[Dict[str, Any]] = None,
        exc_info: Optional[Union[bool, BaseException]] = None,
    ) -> None:
        record = self._prepare_record(message, extra, exc_info)
        self._logger.error(message, extra=record.get("extra", {}), exc_info=exc_info)

    def critical(
        self,
        message: str,
        extra: Optional[Dict[str, Any]] = None,
        exc_info: Optional[Union[bool, BaseException]] = None,
    ) -> None:
        record = self._prepare_record(message, extra, exc_info)
        self._logger.critical(
            message, extra=record.get("extra", {}), exc_info=exc_info
        )

    def set_correlation_id(self, correlation_id: Optional[str]) -> None:
        correlation_id_var.set(correlation_id)

    def set_request_id(self, request_id: Optional[str]) -> None:
        request_id_var.set(request_id)

    def get_correlation_id(self) -> Optional[str]:
        return correlation_id_var.get()

    def get_request_id(self) -> Optional[str]:
        return request_id_var.get()

    def clear_context(self) -> None:
        correlation_id_var.set(None)
        request_id_var.set(None)

    def with_context(
        self,
        correlation_id: Optional[str] = None,
        request_id: Optional[str] = None,
    ):
        class ContextLogger:
            def __init__(self, logger: Logger, cid: Optional[str], rid: Optional[str]):
                self._logger = logger
                self._cid = cid
                self._rid = rid

            def __enter__(self):
                if self._cid is not None:
                    correlation_id_var.set(self._cid)
                if self._rid is not None:
                    request_id_var.set(self._rid)
                return self

            def __exit__(self, *args):
                self._logger.clear_context()

            def debug(self, message: str, extra: Optional[Dict[str, Any]] = None):
                self._logger.debug(message, extra)

            def info(self, message: str, extra: Optional[Dict[str, Any]] = None):
                self._logger.info(message, extra)

            def warning(self, message: str, extra: Optional[Dict[str, Any]] = None):
                self._logger.warning(message, extra)

            def error(self, message: str, extra: Optional[Dict[str, Any]] = None):
                self._logger.error(message, extra)

            def critical(self, message: str, extra: Optional[Dict[str, Any]] = None):
                self._logger.critical(message, extra)

        return ContextLogger(self, correlation_id, request_id)

    def reconfigure(self, config: LogConfig) -> None:
        self.config = config
        self._setup_logging()

    @classmethod
    def get_instance(cls) -> "Logger":
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance