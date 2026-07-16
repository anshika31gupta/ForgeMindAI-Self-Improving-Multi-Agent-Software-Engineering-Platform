export interface HandbookSection {
  id: string;
  title: string;
  subtitle: string;
  content: string;
}

export const handbookSections: HandbookSection[] = [
  {
    id: "part-1",
    title: "1. Repository Philosophy",
    subtitle: "Orchestrated Decoupling & Absolute Isolation",
    content: `## The ForgeMind AI Architectural Thesis

In enterprise multi-agent engineering platforms, the single most common failure mode is **agent state-pollution** and **coupling cascade**. When multiple autonomous agents are allowed to interact in ad-hoc, peer-to-peer networks, the global state space becomes exponentially complex ($O(N^2)$ communication channels), making systemic debugging, auditing, and deterministic security analysis mathematically intractable.

### Core Tenets

1. **The Hermes Central Broker Pattern (Hub-and-Spoke)**
   - **Isolation**: Agents (Workers) are strictly treated as sandboxed, stateless compute environments. No worker is aware of the existence of any other worker.
   - **Deterministic Brokerage**: Every request, state mutation, sub-task partition, and validation boundary flows through **Hermes**. Hermes is the single source of truth for execution context.
   - **State Hydration**: When a worker (such as \`OpenClaw\` or \`Planner\`) is triggered, Hermes hydra-injects the exact minimal context required for that specific task. Once the execution completes, the state is serialized back into Hermes, and the worker is decommissioned.

2. **Slack as the Human-Agent Communication Plane**
   - Human-in-the-loop (HITL) validations, logs, approvals, and error reports are standardized onto a durable channel mesh via Slack API / WebSockets.
   - Rather than inventing a custom, proprietary communication protocol, Slack provides standard, auditable streams that both humans and Hermes can consume and emit.

3. **Multi-Agent Scalability & Boundless Extension**
   - Because agent registration is defined by an abstract base worker model (with strict schemas for input context and output artifacts), adding a new agent (e.g., \`security-auditor\`) requires zero modifications to existing agents. 
   - Each agent exists as an independent sub-module package, preventing dependency bleeding.

### Ownership & Dependency Boundaries

To support high-velocity, multi-team contributions, the repository enforces strict directional boundaries:

| Layer | Responsibility | Allowed Outward Imports |
| :--- | :--- | :--- |
| \`backend/app/agents/*\` | Individual worker contracts and LangGraph execution sub-graphs | Only \`app/schemas\`, \`app/logging\`, and shared \`app/utils\` |
| \`backend/app/orchestrator\` | Hermes routing algorithms, task splitters, and Slack integrations | \`app/agents/*\`, \`app/database\`, \`app/services\` |
| \`backend/app/api\` | HTTP, WebSocket, and webhook entry points | \`app/orchestrator\`, \`app/dependencies\`, \`app/schemas\` |
| \`backend/app/database\` | Async connection pooling, transaction bounds, and core SQLAlchemy models | None (Leaf node) |

*Dependency Direction Rule*: Imports must always flow inwards. Low-level details (such as specific Slack webhook routes or Postgres drivers) must never bleed into the orchestrator logic.
`
  },
  {
    id: "part-2",
    title: "2. Repository Tree & Topology",
    subtitle: "Complete Topographical Design of the Monorepo",
    content: `## Repository Directory Hierarchy

Below is the definitive, production-grade directory layout. This is designed to support scalable parallel development across separate infrastructure, backend, frontend, and site-reliability teams.

\`\`\`text
forgemind-ai/
├── .github/                           # Core GitHub project metadata and CI policies
│   ├── workflows/                      # GitHub actions configurations (CI/CD pipelines)
│   ├── ISSUE_TEMPLATE/                 # Systemic issue and bug report patterns
│   ├── PULL_REQUEST_TEMPLATE.md        # Rigid integration checklists for PR submission
│   └── CODEOWNERS                      # Explicit ownership definition per subdirectory
├── backend/                           # Unified FastAPI backplane
│   ├── app/                           # Core application module
│   │   ├── api/                       # API layer containing versioned routers
│   │   │   └── v1/                    # v1 JSON endpoints and websocket controllers
│   │   ├── core/                      # Global engine setup, secret variables, and CORS
│   │   ├── config/                    # Pydantic BaseSettings and env hydration
│   │   ├── logging/                   # Structlog configuration (JSON formatting)
│   │   ├── database/                  # SQLAlchemy async session configurations
│   │   ├── dependencies/              # FastAPI security and session injectors
│   │   ├── models/                    # SQLAlchemy database tables (Relational models)
│   │   ├── schemas/                   # Pydantic request & response validation shapes
│   │   ├── services/                  # Business layers (non-agent database actions)
│   │   ├── events/                    # Event-broker connection managers (Kafka/Redis)
│   │   ├── orchestrator/              # The Hermes routing pipeline & LangGraph state
│   │   ├── agents/                    # Decoupled agentic worker packages
│   │   │   ├── hermes/                # Hermes state management
│   │   │   ├── planner/               # High-level task decomposing worker
│   │   │   ├── openclaw/              # Codegen and patch-writing worker
│   │   │   ├── reviewer/              # LLM-assisted code review agent
│   │   │   ├── security/              # Code structure security auditor agent
│   │   │   ├── testing/               # Automatic unit-test generator worker
│   │   │   ├── documentation/         # AI-driven API and markdown compiler
│   │   │   ├── deployment/            # Automated cloud infrastructure builder
│   │   │   ├── memory/                # Long-term semantic search vector layer
│   │   │   ├── github/                # GitHub API and webhook handlers
│   │   │   └── slack/                 # Slack App integration (SocketMode/Events)
│   │   ├── health/                    # High-availability liveness/readiness probes
│   │   └── utils/                     # Global algorithms and text manipulation
│   ├── tests/                         # Backend pytest suite (unit, mock, and integration)
│   ├── alembic.ini                    # Database migration registry
│   └── pyproject.toml                 # Modern python packaging metadata (PEP 518/621)
├── frontend/                          # React 19 and Next.js 15 layout
│   ├── app/                           # Next.js App Router folders
│   ├── components/                    # Atomic visual interfaces & shadcn widgets
│   ├── lib/                           # Unified utils and formatting configurations
│   ├── hooks/                         # React custom state hooks (WebSockets, queries)
│   ├── providers/                     # React Context wraps (Theme, Toast, Session)
│   ├── services/                      # Axios/Fetch API client proxies
│   └── styles/                        # Tailwind utility entries and CSS layout
├── docker/                            # Multistage production Dockerfiles
│   ├── Dockerfile.backend             # Highly optimized production Python target
│   └── Dockerfile.frontend            # Standalone distribution target for Next.js 15
├── configs/                           # Global static configurations (Prometheus, Grafana)
├── docs/                              # Architectural Decision Records (ADRs)
├── scripts/                           # Day-0 build, seed, and recovery utilities
└── tests/                             # End-to-end integration and system test suite
\`\`\`

### Directory Purpose Declarations

- **\`.github/\`**: Governs compliance, deployment security, and code-review enforcement.
- **\`backend/\`**: High-throughput FastAPI core. Isolates database drivers from LLM-calling contexts.
- **\`frontend/\`**: Control Desk UI for tracking agent steps, real-time message feeds, and approving code generation.
- **\`docker/\`**: Contains build plans designed for horizontal scalability, zero-downtime rolling updates, and minimized build layers.
- **\`configs/\`**: Keeps infrastructure parameters separate from code bases.
- **\`docs/\`**: Essential developer onboarding assets and ADRs. Prevents tribal knowledge.
`
  },
  {
    id: "part-3",
    title: "3. Root-level Configuration Files",
    subtitle: "The Foundation of Day-0 Operational Systems",
    content: `## Root Files Specification & Manifest

Enterprise quality starts at the absolute root of the repository. These files define formatting rules, dependency isolations, execution standards, and container coordination boundaries.

### Root File Checklist

1. **\`README.md\`**: Onboarding instructions and quickstart configurations. Includes topology.
2. **\`LICENSE\`**: Absolute legal compliance. Standardized on Apache-2.0.
3. **\`.gitignore\`**: Prevents security disasters by guaranteeing keys, caches, virtual environments, and build nodes are never checked in.
4. **\`.editorconfig\`**: Mandates spacing across VS Code, Cursor, IntelliJ, and Vim, eliminating formatting noise.
5. **\`.gitattributes\`**: Normalizes line-endings (\`LF\` vs \`CRLF\`) and manages Git LFS tracking for binary artifacts.
6. **\`.env.example\`**: Self-documenting template of all secrets. No actual values are checked in.
7. **\`docker-compose.yml\`**: Coordinates the Postgres database, Redis messaging layer, FastAPI backend, and Next.js frontend in a private bridge network.
8. **\`Makefile\`**: A simple, unified, language-agnostic interface for developer onboarding.
9. **\`pyproject.toml\`**: Single-file standard for Python packaging, dependency control, and tool settings.
10. **\`package.json\`**: Monorepo root governing standard Node package boundaries.
11. **\`pnpm-workspace.yaml\`**: Sets multi-project workspace mappings for node environments.

---

## 🔒 UV & Requirements.Lock Strategy

### Why requirements.lock is a production anti-pattern for monorepos, and UV is the standard

Traditionally, Python repositories utilized \`requirements.txt\` generated by \`pip freeze\`. In multi-agent platforms with rapid iterations, this approach has fatal limits:
- **Dependency Bleeding**: A dependency updated for Agent A silently overrides or conflicts with Agent B.
- **Slow Resolution**: Standard pip solver takes up to 10 minutes to resolve complex package meshes, ruining CI pipeline times.

### The UV Resolution Paradigm
ForgeMind AI standardizes on **astral-sh/uv** in \`pyproject.toml\`:
- **Deterministic Resolution**: \`uv\` resolves dependencies in milliseconds using an advanced PubGrub algorithm.
- **Workspace-Aware Isolation**: Using PEP 508 / 621 standards, \`uv\` treats the backend as a single coherent workspace with specific dependency groups.
- **Layered Caching**: During multi-stage Docker builds, \`uv\` caches intermediate wheel builds, cutting build-container times from 8 minutes to 22 seconds.
`
  },
  {
    id: "part-4",
    title: "4. Production Python Configuration",
    subtitle: "pyproject.toml Deep Dive & Tool Alignments",
    content: `## Production pyproject.toml Strategy

The \`pyproject.toml\` file is defined as a production-ready declaration of the Python 3.13 platform. Every library and tool is chosen to guarantee maximum execution performance, strict type checking, and standardized formatting.

### Core Dependency Justifications

- **\`fastapi\` & \`uvicorn\`**: Handles async HTTP/WebSocket pipelines with ultra-low latency, running ASGI loops on top of uvloop.
- **\`pydantic\` & \`pydantic-settings\`**: Crucial for type-safe environment variable parsing. Ensures that if a secret variable is missing, the service fails-fast at boot-time rather than crashing during runtime execution.
- **\`sqlalchemy[asyncio]\` & \`asyncpg\`**: Eliminates thread-blocking transactions. Every database interaction uses Python's \`async/await\` loop to handle thousands of concurrent queries without bottlenecking.
- **\`redis\`**: Distributed memory layer supporting state locking, throttling, and session caching.
- **\`structlog\`**: Generates highly structured JSON strings as logs. Crucial for Datadog, Prometheus, or Grafana systems to parse and monitor errors.
- **\`langgraph\`**: State-machine library ideal for structuring Hermes. Rather than basic chain loops, LangGraph models agents as nodes inside a cyclic directed graph.
- **\`opentelemetry-api\` & \`opentelemetry-sdk\`**: Production tracing. Allows monitoring execution times of individual agent nodes (e.g. tracking OpenClaw response time vs LLM provider latency).

---

### Dev Tools Configurations

- **\`ruff\`**: Replacing Black, Flake8, and isort. Ruff is written in Rust and is 100x faster than traditional Python linters.
- **\`mypy\`**: Strict type-checking rules. Mandates that all functions declare precise type annotations (\`strict = true\`). This prevents runtime \`TypeError\` failures within agent loops.
- **\`pytest\` & \`pytest-asyncio\`**: Enterprise testing engine supporting async execution, fixture mocking, and branch coverage checks.
`
  },
  {
    id: "part-5",
    title: "5. Production Container Architecture",
    subtitle: "Highly Optimized Multi-Stage Docker & Compose Orchestration",
    content: `## Docker Architecture Breakdown

Production scalability dictates that images are small, secure, stateless, and fast to boot. ForgeMind AI utilizes optimized **multi-stage Docker builds** for both backend and frontend layers.

### Service Grid Matrix

| Container Name | Base Image | Purpose | Host Port | Health Check Mechanism |
| :--- | :--- | :--- | :--- | :--- |
| \`forgemind_postgres\` | \`postgres:17-alpine\` | Relational storage for transactions, task logs, and user metadata | \`5432\` | \`pg_isready\` checking DB state |
| \`forgemind_redis\` | \`redis:7.2-alpine\` | Distributed queue and active state cache for agent loops | \`6379\` | \`redis-cli ping\` probe |
| \`forgemind_backend\` | \`python:3.13-slim\` | FastAPI engine serving endpoints & hosting Hermes orchestrator | \`8000\` | \`curl\` request to health api |
| \`forgemind_frontend\` | \`node:20-alpine\` | Next.js 15 Standalone Control Desk UI | \`3000\` | HTTP request checking layout |

---

### Backend Dockerfile Optimization Principles

1. **Multi-Stage Separation (\`builder\` vs \`runner\`)**:
   - The \`builder\` stage installs compiler packages (\`build-essential\`, \`libpq-dev\`) and compiles Python wheels.
   - The \`runner\` stage copies only the compiled assets. No development tools, compilers, or caches exist in the final image, reducing size from 900MB to ~130MB.
2. **Standard Non-Root Execution User**:
   - To prevent security container exploits, the frontend runner utilizes a custom \`nextjs\` user with restricted access rights.
3. **Layer Caching Optimization**:
   - Copies files incrementally (\`pyproject.toml\` first, then source files) to avoid invalidating the Docker cache layer when changing business code.
`
  },
  {
    id: "part-6",
    title: "6. Developer Automation Hub",
    subtitle: "Makefile Targets & Shell Workflows",
    content: `## Developer Operations Automation

To guarantee a unified developer workflow regardless of the host operating system (macOS, Linux, WSL), all developer actions are mapped to a declarative GNU \`Makefile\`.

### Makefile Target Specifications

- **\`make install\`**: 
  - Bootstraps the local environment.
  - Generates the \`.env\` file from \`.env.example\` if it does not exist.
  - Installs a dedicated python virtual environment (\`.venv\`), upgrades pip, and uses \`uv\` to resolve and install Python packages.
  - Runs \`pnpm install\` for frontend workspaces.
- **\`make dev\`**:
  - Leverages GNU make's parallel execution flag (\`-j 2\`) to run uvicorn and next.js dev servers concurrently.
- **\`make lint\`**:
  - Automatically executes Ruff linters and static checks over python directories, and runs next.js TypeScript validators.
- **\`make test\`**:
  - Launches Pytest on the backend and runs JS testing tools on the frontend, outputting detailed visual coverage charts.
- **\`make docker-up\` / \`make docker-down\`**:
  - Quick container mesh commands. Ensures local dependencies (databases) are instantly ready.
- **\`make db-revision\` & \`make db-migrate\`**:
  - Database schema orchestration. Simplifies creating and applying SQL database tables.
`
  },
  {
    id: "part-7",
    title: "7. GitHub Repository Infrastructure",
    subtitle: "Pull Request Standards, Security Policies & Owners",
    content: `## Day-0 GitHub Standards

A repository's health in a highly collaborative team requires immediate enforcement of static guardrails, code ownership boundaries, and dependency tracking.

### File Definitions & Strategic Roles

#### 1. \`CODEOWNERS\`
- Directs review notifications automatically to the specialized teams.
- Prevents security-critical modifications (e.g., changes to \`backend/app/database/\`) from merging without explicit review and sign-off from database reliability engineers.

#### 2. \`dependabot.yml\`
- Configured to run weekly package scans.
- Ensures CVE security patches are immediately addressed by automatically submitting clean Pull Requests for outdated libraries.

#### 3. \`pull_request_template.md\`
- Forces developers to sign off on architectural compliance, structured logging compliance, and verification tests before triggering automated CI pipelines.

#### 4. \`ISSUE_TEMPLATE/\`
- Standardizes bug logs and feature requests to eliminate empty or un-actionable tickets.
`
  },
  {
    id: "part-8",
    title: "8. Backend Modular Package Structure",
    subtitle: "Strategic Breakdown of FastAPI Packages",
    content: `## Backend Architecture Breakdown

The backend package is split into dedicated Python namespaces. Each folder has a highly specific responsibility:

### Package Definitions

- **\`api\`**: 
  - Versioned API layers (\`v1/\`, \`v2/\`). Hosts routers, parameter parsing, and maps HTTP requests to services or the orchestrator.
- **\`config\`**:
  - Loads environment settings securely using Pydantic. Validates configuration schemas at startup.
- **\`core\`**:
  - Global engine initializations, CORS parameters, security cryptos, and core platform controllers.
- **\`logging\`**:
  - Setup and controls for structured JSON Logging. Emits logs formatted for quick parsing.
- **\`database\`**:
  - Asynchronous session managers, database pools, and base abstract models.
- **\`dependencies\`**:
  - Common FastAPI security guards (e.g. \`get_current_user\`, \`get_db_session\`, \`verify_api_key\`).
- **\`events\`**:
  - Event brokers (Redis Streams, Kafka) for non-blocking task tracking and agent feedback loops.
- **\`orchestrator\`**:
  - **Hermes Orchestrator Logic**. Configures state charts, context-hydration steps, and manages message loops.
- **\`agents\`**:
  - Autonomous workers. Each worker package contains its unique LLM logic, custom prompts, and domain execution blocks.
- **\`health\`**:
  - Standard Kubernetes readiness and liveness endpoints.
- **\`utils\`**:
  - Independent helpers, mathematical formulas, and string encoders.
- **\`schemas\`**:
  - Unified input/output validations using Pydantic models.
- **\`services\`**:
  - Handles relational DB business logic (CRUD operations for accounts, workspaces, and auditing logs).
`
  },
  {
    id: "part-9",
    title: "9. Frontend Next.js Architecture",
    subtitle: "NextJS 15 React Monorepo Layout & State Management",
    content: `## Next.js 15 Platform Structure

The frontend represents a high-performance Next.js 15 App Router platform, optimized for real-time visualization of agent progress.

### Core Folder Architecture

- **\`app/\`**:
  - Governs standard routes, layout definitions, load boundaries, and error pages using Next.js routing patterns.
- **\`components/\`**:
  - Split into atomic directories:
    - \`ui/\`: Base presentation widgets (buttons, modals, tooltips) configured with Tailwind CSS.
    - \`dashboard/\`: Custom screens representing agent telemetry logs, flow charts, and prompt inputs.
- **\`providers/\`**:
  - Global contexts. Includes light/dark theme providers, toast alert notification managers, and user authentication contexts.
- **\`hooks/\`**:
  - Dynamic hooks supporting WebSocket stream hydration, SSE (Server-Sent Events) trackers, and state controllers.
- **\`services/\`**:
  - Centralized Axios or fetch clients configured with automatic retry loops and interceptors.
- **\`lib/\`**:
  - Common helper assets (e.g. Tailwind style merger utility \`cn()\`).
- **\`types/\`**:
  - Strictly defined TypeScript interfaces. Ensures visual components align exactly with API response shapes.
`
  },
  {
    id: "part-10",
    title: "10. Development Conventions",
    subtitle: "Enterprise Coding Guidelines & Scalability Standards",
    content: `## Professional Engineering Standards

To operate at speed, every engineer at ForgeMind AI adheres to an unyielding set of development principles:

### Naming Conventions

- **Python**: 
  - Directories/Modules: Strictly \`snake_case\` (e.g., \`openclaw_worker\`).
  - Classes: strictly \`PascalCase\` (e.g., \`HermesOrchestrator\`).
  - Functions/Variables: strictly \`snake_case\` (e.g., \`execute_agent_task\`).
- **TypeScript**:
  - Components/Files: \`kebab-case\` or \`PascalCase\` (e.g., \`agent-terminal.tsx\`).
  - Functions/Variables: \`camelCase\` (e.g., \`useAgentConnection\`).

---

### Absolute Dependency Hierarchy Rule

Imports must form an **Acyclic Directed Graph (ADG)**. Under no circumstances should circular imports be tolerated:
- **Rule**: If Package A imports from Package B, Package B is strictly forbidden from importing from Package A.
- **Avoid Coupling**: Any common logic must be extracted into a low-level helper package (e.g., \`backend/app/utils/\`) or passed as parameters.

---

### Scalability Principles

1. **Strict Mock Isolation**:
   - Production execution flows are forbidden from checking for "mock flags".
   - Mocking is handled at the transport or adapter layer using dependency injection.
2. **Stateless Agent State Machines**:
   - Workers are entirely stateless. Every detail needed for worker execution must be explicitly supplied in the activation context payload.
   - Any long-term memory must be queried from the vector database layer and injected by Hermes.
`
  }
];
