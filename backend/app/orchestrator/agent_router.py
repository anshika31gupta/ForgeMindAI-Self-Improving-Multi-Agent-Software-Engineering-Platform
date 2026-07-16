# app/orchestrator/agent_router.py
from typing import Dict, Any, Optional, List, Type
from abc import ABC, abstractmethod
from uuid import UUID
import asyncio


class BaseAgent(ABC):
    @abstractmethod
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        pass

    @abstractmethod
    async def validate(self, input_data: Dict[str, Any]) -> bool:
        pass

    @abstractmethod
    async def cancel(self) -> None:
        pass


class PlannerAgent(BaseAgent):
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        await asyncio.sleep(0.1)
        return {
            "plan": [
                {"step": "clone_repo", "agent": "github"},
                {"step": "generate_docs", "agent": "documentation"},
                {"step": "security_scan", "agent": "security"},
                {"step": "run_tests", "agent": "testing"},
                {"step": "review_code", "agent": "reviewer"},
            ],
            "context": input_data.get("context", {}),
            "original_request": input_data.get("request", {}),
        }

    async def validate(self, input_data: Dict[str, Any]) -> bool:
        return "request" in input_data and "context" in input_data

    async def cancel(self) -> None:
        pass


class GitHubAgent(BaseAgent):
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        await asyncio.sleep(0.2)
        repo_url = input_data.get("repo_url", "https://github.com/example/repo")
        return {
            "repo_url": repo_url,
            "cloned": True,
            "branch": "main",
            "files": ["src/main.py", "src/utils.py", "tests/test_main.py"],
            "commit_hash": "abc123def456",
        }

    async def validate(self, input_data: Dict[str, Any]) -> bool:
        return "repo_url" in input_data

    async def cancel(self) -> None:
        pass


class DocumentationAgent(BaseAgent):
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        await asyncio.sleep(0.3)
        files = input_data.get("files", [])
        return {
            "documentation_generated": True,
            "docs": {
                "README.md": "# Project Documentation\n\nGenerated documentation.",
                "API.md": "## API Reference\n\nAPI documentation.",
            },
            "files_processed": len(files),
        }

    async def validate(self, input_data: Dict[str, Any]) -> bool:
        return "files" in input_data

    async def cancel(self) -> None:
        pass


class SecurityAgent(BaseAgent):
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        await asyncio.sleep(0.25)
        return {
            "security_scan": True,
            "vulnerabilities": [
                {"severity": "high", "file": "src/utils.py", "line": 42},
                {"severity": "low", "file": "src/main.py", "line": 15},
            ],
            "scan_complete": True,
        }

    async def validate(self, input_data: Dict[str, Any]) -> bool:
        return True

    async def cancel(self) -> None:
        pass


class TestingAgent(BaseAgent):
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        await asyncio.sleep(0.35)
        return {
            "tests_run": 25,
            "passed": 23,
            "failed": 2,
            "coverage": 87.5,
            "test_results": [
                {"name": "test_login", "status": "passed"},
                {"name": "test_api", "status": "failed", "error": "Timeout"},
                {"name": "test_database", "status": "passed"},
            ],
        }

    async def validate(self, input_data: Dict[str, Any]) -> bool:
        return True

    async def cancel(self) -> None:
        pass


class ReviewerAgent(BaseAgent):
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        await asyncio.sleep(0.2)
        return {
            "review_complete": True,
            "score": 8.5,
            "comments": [
                {"file": "src/main.py", "line": 10, "comment": "Consider error handling"},
                {"file": "src/utils.py", "line": 5, "comment": "Add type hints"},
            ],
            "approved": True,
            "suggestions": ["Improve test coverage", "Add more documentation"],
        }

    async def validate(self, input_data: Dict[str, Any]) -> bool:
        return True

    async def cancel(self) -> None:
        pass


class AgentRouter:
    def __init__(self):
        self._agents: Dict[str, BaseAgent] = {}
        self._register_default_agents()

    def _register_default_agents(self) -> None:
        self.register_agent("planner", PlannerAgent())
        self.register_agent("github", GitHubAgent())
        self.register_agent("documentation", DocumentationAgent())
        self.register_agent("security", SecurityAgent())
        self.register_agent("testing", TestingAgent())
        self.register_agent("reviewer", ReviewerAgent())

    def register_agent(self, name: str, agent: BaseAgent) -> None:
        self._agents[name] = agent

    def get_agent(self, name: str) -> Optional[BaseAgent]:
        return self._agents.get(name)

    def list_agents(self) -> List[str]:
        return list(self._agents.keys())

    async def route_task(
        self, 
        agent_name: str, 
        input_data: Dict[str, Any]
    ) -> Dict[str, Any]:
        agent = self.get_agent(agent_name)
        if not agent:
            raise ValueError(f"Agent '{agent_name}' not found")
        
        if not await agent.validate(input_data):
            raise ValueError(f"Invalid input data for agent '{agent_name}'")
        
        return await agent.execute(input_data)

    async def cancel_agent(self, agent_name: str) -> None:
        agent = self.get_agent(agent_name)
        if agent:
            await agent.cancel()