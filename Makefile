.PHONY: install dev lint format test docker-up docker-down clean build run-backend run-frontend db-migrate db-revision

SHELL := /bin/bash
PYTHON_VERSION := 3.13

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
