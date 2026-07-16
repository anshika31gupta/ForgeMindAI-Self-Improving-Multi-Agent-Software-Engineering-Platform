"""Dependency Injection Container.

Implements a simple dependency injection container for the application.
This is a placeholder that will be expanded with proper DI in later milestones.

Why Dependency Injection:
1. Testability: Easy to mock dependencies in tests
2. Loose Coupling: Components depend on abstractions, not concrete implementations
3. Reusability: Dependencies can be shared across components
4. Configuration: Dependencies can be configured at composition root
5. Lifecycle Management: Control over dependency lifetimes
"""

from typing import Any, Dict, Optional

from app.config import Settings


class Container:
    """Simple dependency injection container.

    This container holds all application dependencies and provides
    a central location for dependency resolution.

    Future Implementation:
    - Will use proper DI framework (e.g., dependency-injector)
    - Will support different scopes (singleton, request, transient)
    - Will include lazy initialization
    - Will provide dependency graph validation
    """

    def __init__(self, settings: Settings) -> None:
        """Initialize the container with configuration.

        Args:
            settings: Application settings.
        """
        self.settings = settings
        self._dependencies: Dict[str, Any] = {}
        self._initialized: bool = False

    def register(self, name: str, dependency: Any) -> None:
        """Register a dependency in the container.

        Args:
            name: Unique name for the dependency.
            dependency: The dependency instance.
        """
        self._dependencies[name] = dependency

    def get(self, name: str) -> Any:
        """Get a dependency from the container.

        Args:
            name: Name of the dependency.

        Returns:
            The dependency instance.

        Raises:
            KeyError: If the dependency is not found.
        """
        if name not in self._dependencies:
            raise KeyError(f"Dependency '{name}' not found in container")
        return self._dependencies[name]

    def cleanup(self) -> None:
        """Clean up all dependencies.

        This should be called during application shutdown.
        Each dependency should implement its own cleanup logic.
        """
        for name, dependency in self._dependencies.items():
            if hasattr(dependency, "cleanup"):
                try:
                    dependency.cleanup()
                except Exception as e:
                    print(f"Error cleaning up {name}: {e}")

        self._dependencies.clear()
        self._initialized = False