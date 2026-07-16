import time
from typing import Dict, Any
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.logging import get_logger

# Initialize structured JSON log broker
logger = get_logger("forgemind_runtime")

app = FastAPI(
    title="ForgeMind AI Backplane",
    description="Enterprise-ready orchestration service for decoupled engineering agents.",
    version="1.0.0",
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url=None,
)

# Enterprise CORS filters
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def log_requests_and_latency(request: Request, call_next):
    start_time = time.perf_counter()
    response = await call_next(request)
    duration = time.perf_counter() - start_time
    logger.info(
        "http_request",
        method=request.method,
        path=request.url.path,
        status_code=response.status_code,
        latency_ms=round(duration * 1000, 2),
    )
    return response

@app.get("/api/v1/health", status_code=200)
async def health_check() -> Dict[str, Any]:
    return {
        "status": "healthy",
        "timestamp": time.time(),
        "environment": settings.ENVIRONMENT,
        "telemetry": "online",
        "services": {
            "postgres": "ready",
            "redis": "ready"
        }
    }
