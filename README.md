# ForgeMind AI

> **Production-grade Multi-Agent Software Engineering Platform**
> Day-0 Enterprise-Ready Architecture Scaffold

---

## 🏛️ Architecture Philosophy

ForgeMind AI implements the **Hermes Orchestrator** pattern, a highly resilient hub-and-spoke multi-agent system.

1. **Hermes (The Broker)**: Orchestrates and routes all tasks, contexts, and actions.
2. **Workers (Decoupled Executors)**: Decoupled agentic workers (e.g., `OpenClaw`, `Planner`, `Reviewer`) that execute highly specific domain functions.
3. **No Direct P2P Communication**: Workers are strictly forbidden from communicating with each other directly. All messages are serialized and brokered through Hermes.
4. **Slack as the Communication Plane**: The human-agent and agent-agent collaboration layer.

---

## 📂 Repository Topology

```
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
```

---

## ⚡ Day-0 Commands

Use the unified `Makefile` for local environment setup:

```bash
# Install all root and sub-project development dependencies
make install

# Spin up all infrastructure dependencies (Postgres, Redis) and services
make docker-up

# Execute comprehensive static typing and formatting audits
make lint

# Run all test suites across backend and frontend
make test
```
