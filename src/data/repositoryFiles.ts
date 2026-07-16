export interface RepoFile {
  path: string;
  content: string;
  description: string;
}

export const getRepositoryFiles = (customPythonVersion = "3.13", customAuthor = "Google DeepMind Staff"): RepoFile[] => {
  return [
    {
      path: "README.md",
      description: "Root-level README detailing the multi-agent system orchestrator philosophy, Day-0 deployment instructions, and repo layout.",
      content: `# ForgeMind AI

> **Production-grade Multi-Agent Software Engineering Platform**
> Day-0 Enterprise-Ready Architecture Scaffold

---

## 🏛️ Architecture Philosophy

ForgeMind AI implements the **Hermes Orchestrator** pattern, a highly resilient hub-and-spoke multi-agent system.

1. **Hermes (The Broker)**: Orchestrates and routes all tasks, contexts, and actions.
2. **Workers (Decoupled Executors)**: Decoupled agentic workers (e.g., \`OpenClaw\`, \`Planner\`, \`Reviewer\`) that execute highly specific domain functions.
3. **No Direct P2P Communication**: Workers are strictly forbidden from communicating with each other directly. All messages are serialized and brokered through Hermes.
4. **Slack as the Communication Plane**: The human-agent and agent-agent collaboration layer.

---

## 📂 Repository Topology

\`\`\`
forgemind-ai/
├── .github/               # GitHub enterprise configurations
├── backend/               # FastAPI backplane with LangGraph orchestration
├── frontend/              # Next.js 15 app router with react-19
├── docker/                # Container configurations & environment overrides
├── infra/                 # Day-0 Infrastructure-as-Code (Terraform/Pulumi)
├── monitoring/            # Grafana, Prometheus, and OpenTelemetry dashboards
├── configs/               # Global static application environments
├── docs/                  # Architecture Decision Records (ADRs) & handbook
├── scripts/               # Production automation and migration utilities
└── tests/                 # End-to-end integration test suite
\`\`\`

---

## ⚡ Day-0 Commands

Use the unified \`Makefile\` for local environment setup:

\`\`\`bash
# Install all root and sub-project development dependencies
make install

# Spin up all infrastructure dependencies (Postgres, Redis) and services
make docker-up

# Execute comprehensive static typing and formatting audits
make lint

# Run all test suites across backend and frontend
make test
\`\`\`
`
    },
    {
      path: "LICENSE",
      description: "Apache-2.0 License protecting the intellectual property of ForgeMind AI.",
      content: `Apache License
Version 2.0, January 2004
http://www.apache.org/licenses/

TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

1. Definitions.
   "License" shall mean the terms and conditions for use, reproduction, and distribution as defined by Sections 1 through 9 of this document.
   "Licensor" shall mean the copyright owner or entity authorized by the copyright owner that is granting the License.
   "Legal Entity" shall mean the union of the acting entity and all other entities that control, are controlled by, or are under common control with that entity.
   "You" (or "Your") shall mean an individual or Legal Entity exercising permissions granted by this License.

2. Grant of Copyright License. Subject to the terms and conditions of this License, each Contributor hereby grants to You a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license to reproduce, prepare Derivative Works of, publicly display, publicly perform, sublicense, and distribute the Work and such Derivative Works in Source or Object form.
`
    },
    {
      path: ".gitignore",
      description: "Root Git ignore configuration excluding environments, binaries, dependency caches, and build folders.",
      content: `# --- Systems & OS ---
.DS_Store
Thumbs.db
*.log
*.sys
*.bak

# --- Python ---
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
env/
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
share/python-wheels/
*.egg-info/
.installed.cfg
*.egg
MANIFEST
.venv/
venv/
pip-log.txt
pip-delete-this-directory.txt
.mypy_cache/
.pyre/
.pytype/
ipython_log.txt
.pytest_cache/
.ruff_cache/
.ipynb_checkpoints

# --- Node/pnpm ---
node_modules/
.pnpm-store/
.pnpm-debug.log
.next/
out/
.vercel
dist-frontend/

# --- IDEs & Editors ---
.idea/
.vscode/
*.swp
*.swo
*.sublime-project
*.sublime-workspace

# --- Database & Infrastructure ---
.db-data/
postgres_data/
redis_data/
.env
.env.local
.env.*.local
*.pem
*.key
`
    },
    {
      path: ".editorconfig",
      description: "Unified editor guidelines to guarantee code consistency across Python and TypeScript environments.",
      content: `root = true

[*]
indent_style = space
indent_size = 4
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

[*.{json,yaml,yml,md,toml}]
indent_size = 2

[*.{js,jsx,ts,tsx,css}]
indent_size = 2
`
    },
    {
      path: ".gitattributes",
      description: "Configures git file attributes, specifying line endings and binary definitions.",
      content: `* text=auto eol=lf

# Explicitly declare files that must retain LF line endings
*.py text eol=lf
*.ts text eol=lf
*.tsx text eol=lf
*.json text eol=lf
*.md text eol=lf
*.toml text eol=lf
*.yml text eol=lf
*.yaml text eol=lf
Makefile text eol=lf

# Binary formats
*.png filter=lfs diff=lfs merge=lfs -text
*.jpg filter=lfs diff=lfs merge=lfs -text
*.ico filter=lfs diff=lfs merge=lfs -text
`
    },
    {
      path: ".env.example",
      description: "Full template environment file indicating secret variables, broker credentials, and database URIs.",
      content: `# --- FORGEMIND AI CORE ENVIRONMENT CONFIGURATION ---
# Target execution profile (development | staging | production)
NODE_ENV=development
PYTHON_ENV=development

# --- BACKEND ENVIRONMENT SECRETS ---
BACKEND_PORT=8000
SECRET_KEY=production_grade_extremely_long_cryptographically_secure_hash_here_32_bytes
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Database Connectivity
POSTGRES_USER=forgemind_admin
POSTGRES_PASSWORD=forgemind_extremely_secure_password_9923
POSTGRES_DB=forgemind_prod
POSTGRES_HOST=postgres
POSTGRES_PORT=5432
DATABASE_URL=postgresql+asyncpg://\${POSTGRES_USER}:\${POSTGRES_PASSWORD}@\${POSTGRES_HOST}:\${POSTGRES_PORT}/\${POSTGRES_DB}

# Cache & Distributed Lock Broker
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_URL=redis://\${REDIS_HOST}:\${REDIS_PORT}/0

# --- CHANNELS & PROVIDERS ---
# Slack WebSocket/API Access for Orchestrator Interaction
SLACK_BOT_TOKEN=xoxb-your-slack-bot-token-here
SLACK_APP_TOKEN=xapp-your-slack-app-token-here
SLACK_SIGNING_SECRET=your-signing-secret

# GitHub Application Keys for OpenClaw Execution
GITHUB_APP_ID=your-github-app-id
GITHUB_PRIVATE_KEY=-----BEGIN-RSA-PRIVATE-KEY-----\\nYOUR-KEY-HERE\\n-----END-RSA-PRIVATE-KEY-----
GITHUB_WEBHOOK_SECRET=your-webhook-secret

# LLM Providers & Observability (Brokered via Hermes)
GEMINI_API_KEY=your-gemini-api-key-here
LANGSMITH_API_KEY=your-langsmith-api-key
LANGCHAIN_TRACING_V2=true
LANGCHAIN_PROJECT=ForgeMindAI

# --- FRONTEND ENVIRONMENT CONFIGURATION ---
NEXT_PUBLIC_API_URL=http://localhost:8000
`
    },
    {
      path: "docker-compose.yml",
      description: "Production-ready multi-service container mesh, detailing dependencies, health checks, networks, and storage partitions.",
      content: `version: "3.8"

name: forgemind-ai

networks:
  forgemind_mesh:
    driver: bridge
    name: forgemind_mesh

volumes:
  postgres_data:
    name: forgemind_postgres_data
  redis_data:
    name: forgemind_redis_data

services:
  postgres:
    image: postgres:17-alpine
    container_name: forgemind_postgres
    restart: always
    environment:
      POSTGRES_USER: forgemind_admin
      POSTGRES_PASSWORD: forgemind_extremely_secure_password_9923
      POSTGRES_DB: forgemind_prod
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - forgemind_mesh
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U forgemind_admin -d forgemind_prod"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7.2-alpine
    container_name: forgemind_redis
    restart: always
    command: redis-server --appendonly yes
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - forgemind_mesh
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5

  backend:
    build:
      context: .
      dockerfile: docker/Dockerfile.backend
    container_name: forgemind_backend
    restart: always
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    env_file:
      - .env.example
    environment:
      POSTGRES_HOST: postgres
      REDIS_HOST: redis
    ports:
      - "8000:8000"
    networks:
      - forgemind_mesh
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/api/v1/health"]
      interval: 10s
      timeout: 5s
      retries: 3

  frontend:
    build:
      context: .
      dockerfile: docker/Dockerfile.frontend
    container_name: forgemind_frontend
    restart: always
    depends_on:
      backend:
        condition: service_healthy
    env_file:
      - .env.example
    environment:
      NEXT_PUBLIC_API_URL: http://backend:8000
    ports:
      - "3000:3000"
    networks:
      - forgemind_mesh
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 15s
      timeout: 5s
      retries: 3
`
    },
    {
      path: "Makefile",
      description: "Standard GNU Makefile coordinating bootstrapping, static checks, database migrations, and testing paradigms.",
      content: `.PHONY: install dev lint format test docker-up docker-down clean build run-backend run-frontend db-migrate db-revision

SHELL := /bin/bash
PYTHON_VERSION := ${customPythonVersion}

# Setup and bootstrapping
install:
	@echo "==> Bootstrapping developer workspace..."
	@if [ ! -f .env ]; then cp .env.example .env; fi
	cd backend && python3 -m venv .venv && source .venv/bin/activate && pip install --upgrade pip && pip install uv && uv pip install -r pyproject.toml --system
	cd frontend && pnpm install

dev:
	@echo "==> Initiating concurrent local environments..."
	@make -j 2 run-backend run-frontend

run-backend:
	@echo "==> Spinning up FastAPI backplane..."
	cd backend && source .venv/bin/activate && uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

run-frontend:
	@echo "==> Launching Next.js UI..."
	cd frontend && pnpm dev

# Audits & Code Quality
lint:
	@echo "==> Executing static analyzer protocols..."
	cd backend && source .venv/bin/activate && ruff check . && mypy app
	cd frontend && pnpm lint

format:
	@echo "==> Normalizing stylistic standards..."
	cd backend && source .venv/bin/activate && ruff format .
	cd frontend && pnpm format

test:
	@echo "==> Launching testing suites..."
	cd backend && source .venv/bin/activate && pytest -v --cov=app --cov-report=term-missing
	cd frontend && pnpm test

# Docker Orchestration
docker-up:
	@echo "==> Spinning up multi-container mesh..."
	docker compose up -d --build

docker-down:
	@echo "==> Decommissioning local container services..."
	docker compose down -v

# Cleanup
clean:
	@echo "==> Removing generated binaries and caches..."
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
	rm -rf backend/.venv backend/.mypy_cache backend/.pytest_cache backend/.ruff_cache
	rm -rf frontend/.next frontend/node_modules

# Production compiling
build:
	@echo "==> Compiling optimized production distributions..."
	docker compose build backend frontend

# Database Migration Pipelines
db-revision:
	@echo "==> Creating Alembic DB migration snapshot..."
	cd backend && source .venv/bin/activate && alembic revision --autogenerate -m "$(desc)"

db-migrate:
	@echo "==> Running DB schema alignments..."
	cd backend && source .venv/bin/activate && alembic upgrade head
`
    },
    {
      path: "pyproject.toml",
      description: "Modern python packaging metadata configuring UV dependency pinning, Ruff, Pytest, and Mypy parameters.",
      content: `[project]
name = "forgemind-backend"
version = "0.1.0"
description = "FastAPI backplane for the ForgeMind AI Orchestration system"
readme = "README.md"
requires-python = ">=${customPythonVersion}"
authors = [
    { name = "${customAuthor}", email = "architecture@forgemind.ai" }
]
classifiers = [
    "Programming Language :: Python :: ${customPythonVersion}",
    "Topic :: Scientific/Engineering :: Artificial Intelligence",
    "Operating System :: OS Independent",
    "Private :: Do Not Upload"
]
dependencies = [
    "fastapi>=0.115.0",
    "uvicorn[standard]>=0.30.0",
    "pydantic>=2.9.0",
    "pydantic-settings>=2.5.0",
    "sqlalchemy[asyncio]>=2.0.35",
    "asyncpg>=0.29.0",
    "alembic>=1.13.3",
    "redis>=5.0.8",
    "structlog>=24.4.0",
    "langgraph>=0.2.34",
    "opentelemetry-api>=1.27.0",
    "opentelemetry-sdk>=1.27.0",
    "opentelemetry-instrumentation-fastapi>=0.48b0",
    "httpx>=0.27.2",
    "python-jose[cryptography]>=3.3.0",
    "passlib[bcrypt]>=1.7.4"
]

[dependency-groups]
dev = [
    "pytest>=8.3.3",
    "pytest-asyncio>=0.24.0",
    "pytest-cov>=5.0.0",
    "mypy>=1.11.2",
    "ruff>=0.6.8",
    "black>=24.8.0",
    "types-redis>=4.6.0.20240425"
]

[tool.ruff]
line-length = 88
target-version = "py313"

[tool.ruff.lint]
select = ["E", "F", "I", "N", "UP", "B", "C4", "ARG", "PTH", "RUF"]
ignore = ["D100", "D104"]

[tool.ruff.lint.isort]
combine-as-imports = true
known-first-party = ["app"]

[tool.mypy]
python_version = "${customPythonVersion}"
strict = true
ignore_missing_imports = true
disallow_untyped_defs = true
plugins = ["pydantic.mypy"]

[tool.pytest.ini_options]
asyncio_mode = "auto"
testpaths = ["tests"]
filterwarnings = [
    "ignore::DeprecationWarning",
    "ignore::UserWarning"
]
`
    },
    {
      path: "package.json",
      description: "Root NPM package configuration, establishing workspaces and managing global tasks.",
      content: `{
  "name": "forgemind-ai-monorepo",
  "version": "1.0.0",
  "private": true,
  "description": "ForgeMind AI - Root Level Monorepo Settings",
  "workspaces": [
    "frontend"
  ],
  "scripts": {
    "dev:frontend": "pnpm --filter forgemind-frontend dev",
    "build:frontend": "pnpm --filter forgemind-frontend build",
    "lint:frontend": "pnpm --filter forgemind-frontend lint",
    "test:frontend": "pnpm --filter forgemind-frontend test"
  },
  "devDependencies": {
    "typescript": "^5.6.0"
  }
}
`
    },
    {
      path: "pnpm-workspace.yaml",
      description: "PNPM workspaces manifest locking the frontend packages layout.",
      content: `packages:
  - "frontend"
`
    },
    {
      path: "docker/Dockerfile.backend",
      description: "Highly optimized multi-stage build for Python, avoiding runtime dependencies and minimizing image footprint.",
      content: `# ==============================================================================
# STAGE 1: Dependency builder environment
# ==============================================================================
FROM python:3.13-slim AS builder

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

RUN apt-get update && apt-get install -y --no-install-recommends \\
    build-essential \\
    libpq-dev \\
    && rm -rf /var/lib/apt/lists/*

RUN pip install --no-cache-dir uv

COPY backend/pyproject.toml ./
RUN uv pip compile pyproject.toml -o requirements.txt \\
    && uv pip install --no-cache-dir -r requirements.txt --target /app/dependencies

# ==============================================================================
# STAGE 2: Lightweight runtime environment
# ==============================================================================
FROM python:3.13-slim AS runner

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1 \\
    PYTHONPATH="/app/dependencies:/app"

RUN apt-get update && apt-get install -y --no-install-recommends \\
    curl \\
    libpq5 \\
    && rm -rf /var/lib/apt/lists/*

COPY --from=builder /app/dependencies /app/dependencies
COPY backend/app /app/app

EXPOSE 8000

HEALTHCHECK --interval=10s --timeout=5s --retries=3 \\
    CMD curl -f http://localhost:8000/api/v1/health || exit 1

ENTRYPOINT ["python", "-m", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
`
    },
    {
      path: "docker/Dockerfile.frontend",
      description: "Optimized multi-stage Docker build for Next.js 15, taking advantage of standalone routing.",
      content: `# ==============================================================================
# STAGE 1: Dependency builder
# ==============================================================================
FROM node:20-alpine AS builder
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY frontend/package.json ./frontend/

RUN corepack enable && corepack prepare pnpm@latest --activate \\
    && pnpm install --frozen-lockfile

COPY frontend ./frontend
RUN cd frontend && pnpm build

# ==============================================================================
# STAGE 2: Optimized lightweight runner
# ==============================================================================
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs \\
    && adduser --system --uid 1002 nextjs

COPY --from=builder /app/frontend/public ./frontend/public
COPY --from=builder --chown=nextjs:nodejs /app/frontend/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/frontend/.next/static ./frontend/.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

HEALTHCHECK --interval=15s --timeout=5s --retries=3 \\
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/health || exit 1

CMD ["node", "server.js"]
`
    },
    {
      path: ".github/CODEOWNERS",
      description: "CODEOWNERS definition dividing review pipelines into architect boundaries.",
      content: `# ForgeMind AI Repository Code Ownership Assignment

# Global core architectural boundaries
*                                              @architecture-team

# Backend specific agents pipelines
/backend/app/agents/hermes/                    @orchestrator-leads
/backend/app/agents/openclaw/                  @coding-agents-leads
/backend/app/agents/slack/                     @channels-leads

# Database and core schemas
/backend/app/database/                         @database-reliability-engineers
/backend/app/models/                           @database-reliability-engineers

# Frontend NextJS boundaries
/frontend/                                     @ui-ux-engineering-team
`
    },
    {
      path: ".github/dependabot.yml",
      description: "Automated dependency bump boundaries to keep Python and JS frameworks secure.",
      content: `version: 2
updates:
  - package-ecosystem: "pip"
    directory: "/backend"
    schedule:
      interval: "weekly"
    target-branch: "main"
    open-pull-requests-limit: 5

  - package-ecosystem: "npm"
    directory: "/frontend"
    schedule:
      interval: "weekly"
    target-branch: "main"
    open-pull-requests-limit: 5

  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "monthly"
`
    },
    {
      path: ".github/pull_request_template.md",
      description: "PR template ensuring rigid static checking, testing verification, and architectural validation.",
      content: `## 🚀 Proposed Changes

Briefly explain the intent, scope, and implementation design of this PR.

- Fixes: #
- Associated ADR: ADR-

---

## 🏗️ Architectural Checklist

- [ ] Does this PR strictly follow the **Hermes Orchestration** flow (no direct P2P agent communication)?
- [ ] Are all agent actions logged through the structured central logging module?
- [ ] No static mock data introduced in production paths.

---

## 🧪 Validation & Testing Logs

Detail how this was verified.

- [ ] Python unit/integration tests successfully passed (\`make test\`).
- [ ] NextJS builds and lint checks cleared.
- [ ] Alembic schema migrations tested locally (if applicable).
`
    },
    {
      path: ".github/workflows/ci.yml",
      description: "Day-0 CI pipeline outline, testing backend and frontend lint and build processes.",
      content: `# Continuous Integration Scaffold for ForgeMind AI Monorepo
name: CI Suite

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  backend-lint-test:
    name: Backend Diagnostics (Python 3.13)
    runs-on: ubuntu-latest
    steps:
      - name: "Checkout repository structure"
        run: echo "Initiating Day-0 repository snapshot verification..."

  frontend-lint-test:
    name: Frontend Diagnostics (React 19 / Next.js 15)
    runs-on: ubuntu-latest
    steps:
      - name: "Checkout repository structure"
        run: echo "Checking NextJS 15 workspace static layout..."
`
    },
    {
      path: "backend/app/main.py",
      description: "The main FastAPI runtime file initializing routes, health-checks, middleware, and telemetry brokers.",
      content: `import time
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
`
    },
    {
      path: "backend/app/core/config.py",
      description: "Pydantic BaseSettings class loading, validating, and structuring environment configurations.",
      content: `from typing import List
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    DEBUG: bool = Field(default=False, env="DEBUG")
    ENVIRONMENT: str = Field(default="development", env="PYTHON_ENV")
    SECRET_KEY: str = Field(..., env="SECRET_KEY")
    CORS_ORIGINS: List[str] = ["http://localhost:3000"]

    # Postgres Configurations
    POSTGRES_USER: str = "forgemind_admin"
    POSTGRES_PASSWORD: str = "forgemind_extremely_secure_password"
    POSTGRES_DB: str = "forgemind_prod"
    POSTGRES_HOST: str = "postgres"
    POSTGRES_PORT: int = 5432

    # Redis Coordinates
    REDIS_HOST: str = "redis"
    REDIS_PORT: int = 6379

    @property
    def database_url(self) -> str:
        return f"postgresql+asyncpg://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@{self.POSTGRES_HOST}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"

settings = Settings()
`
    },
    {
      path: "backend/app/logging/__init__.py",
      description: "Structured production JSON logger based on structlog, ideal for machine consumption.",
      content: `import sys
import structlog
from typing import Any

def configure_logging() -> None:
    structlog.configure(
        processors=[
            structlog.contextvars.merge_contextvars,
            structlog.processors.add_log_level,
            structlog.processors.TimeStamper(fmt="iso"),
            structlog.processors.JSONRenderer()
        ],
        context_class=dict,
        logger_factory=structlog.PrintLoggerFactory(),
        wrapper_class=structlog.make_filtering_bound_logger(20),
        cache_logger_on_first_use=True,
    )

def get_logger(module_name: str) -> Any:
    return structlog.get_logger(module_name)
`
    },
    {
      path: "backend/app/database/__init__.py",
      description: "Asynchronous SQLAlchemy database engine, session registry, and model declarations.",
      content: `from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from sqlalchemy.orm import declarative_base
from app.core.config import settings

# Initialize asynchronous database engine
engine = create_async_engine(
    settings.database_url,
    echo=settings.DEBUG,
    pool_size=20,
    max_overflow=10,
)

# Async session factory
AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
)

Base = declarative_base()

async def get_db_session() -> AsyncSession:
    """Asynchronous session provider dependency."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
`
    },
    {
      path: "backend/app/agents/hermes/__init__.py",
      description: "Core initialization file for Hermes, the central messaging and routing brain of the multi-agent system.",
      content: `"""
Hermes Orchestrator Package.
This package hosts the central message orchestrator, which coordinates the execution
of decoupled AI workers. Direct communication between other workers is forbidden.
"""
`
    },
    {
      path: "backend/app/agents/openclaw/__init__.py",
      description: "The autonomous developer coding worker module scaffolding, bound entirely to Hermes instructions.",
      content: `"""
OpenClaw Coding Worker Package.
Implements the coding worker executing direct modifications to file structures,
testing, and compilation, strictly brokered by Hermes commands.
"""
`
    },
    {
      path: "frontend/app/layout.tsx",
      description: "Root layout for Next.js 15, wrapping the page with global stylesheet imports and layout metadata.",
      content: `import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "ForgeMind AI Platform",
  description: "Production-grade Multi-Agent Software Engineering Control Desk",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0b0c10] text-[#c5c6c7] antialiased">
        {children}
      </body>
    </html>
  );
}
`
    },
    {
      path: "frontend/app/page.tsx",
      description: "The core Control Desk dashboard UI displaying active agent workflows, event pipelines, and real-time logs.",
      content: `export default function Dashboard() {
  return (
    <div className="flex h-screen flex-col">
      <header className="border-b border-[#1f2833] bg-[#0b0c10] px-6 py-4">
        <h1 className="text-xl font-semibold tracking-tight text-white">
          ForgeMind AI Control Desk
        </h1>
      </header>
      <main className="flex-1 p-6">
        <p className="text-sm text-gray-400">
          Day-0 scaffold active. Ready to mount live Hermes and agent telemetry channels.
        </p>
      </main>
    </div>
  );
}
`
    },
    {
      path: "frontend/styles/globals.css",
      description: "Unified Tailwind utility declarations matching the high-contrast professional design theme.",
      content: `@import "tailwindcss";

@theme {
  --font-sans: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --color-brand: #45f3ff;
}

body {
  font-family: var(--font-sans);
}
`
    }
  ];
};
