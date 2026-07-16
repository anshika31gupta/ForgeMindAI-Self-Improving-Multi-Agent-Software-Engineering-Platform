"""Event type definitions and categories.

This module defines all event types and their categories used throughout
the ForgeMind AI backend.
"""

from enum import Enum, auto
from typing import Dict, Set, Optional


class EventCategory(str, Enum):
    """Categories of events."""
    
    SYSTEM = "system"
    USER = "user"
    PROJECT = "project"
    CHAT = "chat"
    MESSAGE = "message"
    TASK = "task"
    AGENT = "agent"
    WORKFLOW = "workflow"
    DATABASE = "database"
    CACHE = "cache"
    AUTH = "auth"
    SECURITY = "security"
    AI = "ai"
    GITHUB = "github"
    DOCUMENTATION = "documentation"
    SLACK = "slack"
    DEPLOYMENT = "deployment"
    WEBHOOK = "webhook"


class EventType(str, Enum):
    """All event types in the system."""
    
    # System events
    SYSTEM_STARTED = "system.started"
    SYSTEM_STOPPED = "system.stopped"
    SYSTEM_ERROR = "system.error"
    SYSTEM_WARNING = "system.warning"
    SYSTEM_CONFIG_CHANGED = "system.config.changed"
    
    # User events
    USER_CREATED = "user.created"
    USER_UPDATED = "user.updated"
    USER_DELETED = "user.deleted"
    USER_LOGGED_IN = "user.logged.in"
    USER_LOGGED_OUT = "user.logged.out"
    USER_EMAIL_VERIFIED = "user.email.verified"
    USER_PASSWORD_CHANGED = "user.password.changed"
    USER_ROLE_CHANGED = "user.role.changed"
    
    # Project events
    PROJECT_CREATED = "project.created"
    PROJECT_UPDATED = "project.updated"
    PROJECT_DELETED = "project.deleted"
    PROJECT_ARCHIVED = "project.archived"
    PROJECT_RESTORED = "project.restored"
    PROJECT_SHARED = "project.shared"
    
    # Chat events
    CHAT_REQUESTED = "chat.requested"
    CHAT_STARTED = "chat.started"
    CHAT_COMPLETED = "chat.completed"
    CHAT_CANCELLED = "chat.cancelled"
    CHAT_FAILED = "chat.failed"
    CHAT_ABORTED = "chat.aborted"
    CHAT_TIMEOUT = "chat.timeout"
    
    # Message events
    MESSAGE_CREATED = "message.created"
    MESSAGE_DELIVERED = "message.delivered"
    MESSAGE_READ = "message.read"
    MESSAGE_UPDATED = "message.updated"
    MESSAGE_DELETED = "message.deleted"
    MESSAGE_REACTED = "message.reacted"
    
    # Task events
    TASK_CREATED = "task.created"
    TASK_STARTED = "task.started"
    TASK_COMPLETED = "task.completed"
    TASK_FAILED = "task.failed"
    TASK_CANCELLED = "task.cancelled"
    TASK_RETRYING = "task.retrying"
    TASK_PAUSED = "task.paused"
    TASK_RESUMED = "task.resumed"
    TASK_ASSIGNED = "task.assigned"
    TASK_PROGRESS = "task.progress"
    
    # Agent events
    AGENT_STARTED = "agent.started"
    AGENT_STOPPED = "agent.stopped"
    AGENT_FAILED = "agent.failed"
    AGENT_REGISTERED = "agent.registered"
    AGENT_UNREGISTERED = "agent.unregistered"
    AGENT_HEARTBEAT = "agent.heartbeat"
    AGENT_THINKING = "agent.thinking"
    AGENT_DECISION = "agent.decision"
    AGENT_ACTION = "agent.action"
    
    # Workflow events
    WORKFLOW_STARTED = "workflow.started"
    WORKFLOW_COMPLETED = "workflow.completed"
    WORKFLOW_FAILED = "workflow.failed"
    WORKFLOW_PAUSED = "workflow.paused"
    WORKFLOW_RESUMED = "workflow.resumed"
    WORKFLOW_STEP_COMPLETED = "workflow.step.completed"
    WORKFLOW_STEP_FAILED = "workflow.step.failed"
    
    # Database events
    DB_CONNECTED = "db.connected"
    DB_DISCONNECTED = "db.disconnected"
    DB_QUERY_EXECUTED = "db.query.executed"
    DB_QUERY_FAILED = "db.query.failed"
    DB_MIGRATION_STARTED = "db.migration.started"
    DB_MIGRATION_COMPLETED = "db.migration.completed"
    DB_MIGRATION_FAILED = "db.migration.failed"
    
    # Cache events
    CACHE_HIT = "cache.hit"
    CACHE_MISS = "cache.miss"
    CACHE_SET = "cache.set"
    CACHE_DELETE = "cache.delete"
    CACHE_CLEAR = "cache.clear"
    CACHE_ERROR = "cache.error"
    
    # Auth events
    AUTH_LOGIN_SUCCESS = "auth.login.success"
    AUTH_LOGIN_FAILED = "auth.login.failed"
    AUTH_LOGOUT = "auth.logout"
    AUTH_TOKEN_REFRESHED = "auth.token.refreshed"
    AUTH_TOKEN_EXPIRED = "auth.token.expired"
    AUTH_PERMISSION_DENIED = "auth.permission.denied"
    
    # Security events
    SECURITY_BREACH_DETECTED = "security.breach.detected"
    SECURITY_SCAN_STARTED = "security.scan.started"
    SECURITY_SCAN_COMPLETED = "security.scan.completed"
    SECURITY_VULNERABILITY_FOUND = "security.vulnerability.found"
    SECURITY_RATE_LIMITED = "security.rate.limited"
    
    # AI events
    AI_REQUESTED = "ai.requested"
    AI_RESPONDED = "ai.responded"
    AI_FAILED = "ai.failed"
    AI_MODEL_LOADED = "ai.model.loaded"
    AI_MODEL_UNLOADED = "ai.model.unloaded"
    AI_GENERATION_STARTED = "ai.generation.started"
    AI_GENERATION_COMPLETED = "ai.generation.completed"
    AI_EMBEDDING_CREATED = "ai.embedding.created"
    AI_EMBEDDING_FAILED = "ai.embedding.failed"
    
    # GitHub events
    GITHUB_REPO_CLONED = "github.repo.cloned"
    GITHUB_REPO_CLONE_FAILED = "github.repo.clone.failed"
    GITHUB_COMMIT_PUSHED = "github.commit.pushed"
    GITHUB_PR_CREATED = "github.pr.created"
    GITHUB_PR_MERGED = "github.pr.merged"
    GITHUB_RELEASE_CREATED = "github.release.created"
    GITHUB_WEBHOOK_RECEIVED = "github.webhook.received"
    
    # Documentation events
    DOC_GENERATED = "doc.generated"
    DOC_GENERATION_FAILED = "doc.generation.failed"
    DOC_UPDATED = "doc.updated"
    DOC_DELETED = "doc.deleted"
    DOC_EXPORTED = "doc.exported"
    
    # Slack events
    SLACK_MESSAGE_SENT = "slack.message.sent"
    SLACK_MESSAGE_FAILED = "slack.message.failed"
    SLACK_CHANNEL_CREATED = "slack.channel.created"
    SLACK_WEBHOOK_RECEIVED = "slack.webhook.received"
    
    # Deployment events
    DEPLOYMENT_STARTED = "deployment.started"
    DEPLOYMENT_COMPLETED = "deployment.completed"
    DEPLOYMENT_FAILED = "deployment.failed"
    DEPLOYMENT_ROLLBACK = "deployment.rollback"
    DEPLOYMENT_FINISHED = "deployment.finished"
    DEPLOYMENT_VERIFIED = "deployment.verified"
    
    # Webhook events
    WEBHOOK_RECEIVED = "webhook.received"
    WEBHOOK_PROCESSED = "webhook.processed"
    WEBHOOK_FAILED = "webhook.failed"
    WEBHOOK_RETRYING = "webhook.retrying"
    
    # Generic wildcard for subscriptions
    ALL = "*"


# Mapping of event types to their categories
_EVENT_CATEGORY_MAP: Dict[EventType, EventCategory] = {
    # System
    EventType.SYSTEM_STARTED: EventCategory.SYSTEM,
    EventType.SYSTEM_STOPPED: EventCategory.SYSTEM,
    EventType.SYSTEM_ERROR: EventCategory.SYSTEM,
    EventType.SYSTEM_WARNING: EventCategory.SYSTEM,
    EventType.SYSTEM_CONFIG_CHANGED: EventCategory.SYSTEM,
    
    # User
    EventType.USER_CREATED: EventCategory.USER,
    EventType.USER_UPDATED: EventCategory.USER,
    EventType.USER_DELETED: EventCategory.USER,
    EventType.USER_LOGGED_IN: EventCategory.USER,
    EventType.USER_LOGGED_OUT: EventCategory.USER,
    EventType.USER_EMAIL_VERIFIED: EventCategory.USER,
    EventType.USER_PASSWORD_CHANGED: EventCategory.USER,
    EventType.USER_ROLE_CHANGED: EventCategory.USER,
    
    # Project
    EventType.PROJECT_CREATED: EventCategory.PROJECT,
    EventType.PROJECT_UPDATED: EventCategory.PROJECT,
    EventType.PROJECT_DELETED: EventCategory.PROJECT,
    EventType.PROJECT_ARCHIVED: EventCategory.PROJECT,
    EventType.PROJECT_RESTORED: EventCategory.PROJECT,
    EventType.PROJECT_SHARED: EventCategory.PROJECT,
    
    # Chat
    EventType.CHAT_REQUESTED: EventCategory.CHAT,
    EventType.CHAT_STARTED: EventCategory.CHAT,
    EventType.CHAT_COMPLETED: EventCategory.CHAT,
    EventType.CHAT_CANCELLED: EventCategory.CHAT,
    EventType.CHAT_FAILED: EventCategory.CHAT,
    EventType.CHAT_ABORTED: EventCategory.CHAT,
    EventType.CHAT_TIMEOUT: EventCategory.CHAT,
    
    # Message
    EventType.MESSAGE_CREATED: EventCategory.MESSAGE,
    EventType.MESSAGE_DELIVERED: EventCategory.MESSAGE,
    EventType.MESSAGE_READ: EventCategory.MESSAGE,
    EventType.MESSAGE_UPDATED: EventCategory.MESSAGE,
    EventType.MESSAGE_DELETED: EventCategory.MESSAGE,
    EventType.MESSAGE_REACTED: EventCategory.MESSAGE,
    
    # Task
    EventType.TASK_CREATED: EventCategory.TASK,
    EventType.TASK_STARTED: EventCategory.TASK,
    EventType.TASK_COMPLETED: EventCategory.TASK,
    EventType.TASK_FAILED: EventCategory.TASK,
    EventType.TASK_CANCELLED: EventCategory.TASK,
    EventType.TASK_RETRYING: EventCategory.TASK,
    EventType.TASK_PAUSED: EventCategory.TASK,
    EventType.TASK_RESUMED: EventCategory.TASK,
    EventType.TASK_ASSIGNED: EventCategory.TASK,
    EventType.TASK_PROGRESS: EventCategory.TASK,
    
    # Agent
    EventType.AGENT_STARTED: EventCategory.AGENT,
    EventType.AGENT_STOPPED: EventCategory.AGENT,
    EventType.AGENT_FAILED: EventCategory.AGENT,
    EventType.AGENT_REGISTERED: EventCategory.AGENT,
    EventType.AGENT_UNREGISTERED: EventCategory.AGENT,
    EventType.AGENT_HEARTBEAT: EventCategory.AGENT,
    EventType.AGENT_THINKING: EventCategory.AGENT,
    EventType.AGENT_DECISION: EventCategory.AGENT,
    EventType.AGENT_ACTION: EventCategory.AGENT,
    
    # Workflow
    EventType.WORKFLOW_STARTED: EventCategory.WORKFLOW,
    EventType.WORKFLOW_COMPLETED: EventCategory.WORKFLOW,
    EventType.WORKFLOW_FAILED: EventCategory.WORKFLOW,
    EventType.WORKFLOW_PAUSED: EventCategory.WORKFLOW,
    EventType.WORKFLOW_RESUMED: EventCategory.WORKFLOW,
    EventType.WORKFLOW_STEP_COMPLETED: EventCategory.WORKFLOW,
    EventType.WORKFLOW_STEP_FAILED: EventCategory.WORKFLOW,
    
    # Database
    EventType.DB_CONNECTED: EventCategory.DATABASE,
    EventType.DB_DISCONNECTED: EventCategory.DATABASE,
    EventType.DB_QUERY_EXECUTED: EventCategory.DATABASE,
    EventType.DB_QUERY_FAILED: EventCategory.DATABASE,
    EventType.DB_MIGRATION_STARTED: EventCategory.DATABASE,
    EventType.DB_MIGRATION_COMPLETED: EventCategory.DATABASE,
    EventType.DB_MIGRATION_FAILED: EventCategory.DATABASE,
    
    # Cache
    EventType.CACHE_HIT: EventCategory.CACHE,
    EventType.CACHE_MISS: EventCategory.CACHE,
    EventType.CACHE_SET: EventCategory.CACHE,
    EventType.CACHE_DELETE: EventCategory.CACHE,
    EventType.CACHE_CLEAR: EventCategory.CACHE,
    EventType.CACHE_ERROR: EventCategory.CACHE,
    
    # Auth
    EventType.AUTH_LOGIN_SUCCESS: EventCategory.AUTH,
    EventType.AUTH_LOGIN_FAILED: EventCategory.AUTH,
    EventType.AUTH_LOGOUT: EventCategory.AUTH,
    EventType.AUTH_TOKEN_REFRESHED: EventCategory.AUTH,
    EventType.AUTH_TOKEN_EXPIRED: EventCategory.AUTH,
    EventType.AUTH_PERMISSION_DENIED: EventCategory.AUTH,
    
    # Security
    EventType.SECURITY_BREACH_DETECTED: EventCategory.SECURITY,
    EventType.SECURITY_SCAN_STARTED: EventCategory.SECURITY,
    EventType.SECURITY_SCAN_COMPLETED: EventCategory.SECURITY,
    EventType.SECURITY_VULNERABILITY_FOUND: EventCategory.SECURITY,
    EventType.SECURITY_RATE_LIMITED: EventCategory.SECURITY,
    
    # AI
    EventType.AI_REQUESTED: EventCategory.AI,
    EventType.AI_RESPONDED: EventCategory.AI,
    EventType.AI_FAILED: EventCategory.AI,
    EventType.AI_MODEL_LOADED: EventCategory.AI,
    EventType.AI_MODEL_UNLOADED: EventCategory.AI,
    EventType.AI_GENERATION_STARTED: EventCategory.AI,
    EventType.AI_GENERATION_COMPLETED: EventCategory.AI,
    EventType.AI_EMBEDDING_CREATED: EventCategory.AI,
    EventType.AI_EMBEDDING_FAILED: EventCategory.AI,
    
    # GitHub
    EventType.GITHUB_REPO_CLONED: EventCategory.GITHUB,
    EventType.GITHUB_REPO_CLONE_FAILED: EventCategory.GITHUB,
    EventType.GITHUB_COMMIT_PUSHED: EventCategory.GITHUB,
    EventType.GITHUB_PR_CREATED: EventCategory.GITHUB,
    EventType.GITHUB_PR_MERGED: EventCategory.GITHUB,
    EventType.GITHUB_RELEASE_CREATED: EventCategory.GITHUB,
    EventType.GITHUB_WEBHOOK_RECEIVED: EventCategory.GITHUB,
    
    # Documentation
    EventType.DOC_GENERATED: EventCategory.DOCUMENTATION,
    EventType.DOC_GENERATION_FAILED: EventCategory.DOCUMENTATION,
    EventType.DOC_UPDATED: EventCategory.DOCUMENTATION,
    EventType.DOC_DELETED: EventCategory.DOCUMENTATION,
    EventType.DOC_EXPORTED: EventCategory.DOCUMENTATION,
    
    # Slack
    EventType.SLACK_MESSAGE_SENT: EventCategory.SLACK,
    EventType.SLACK_MESSAGE_FAILED: EventCategory.SLACK,
    EventType.SLACK_CHANNEL_CREATED: EventCategory.SLACK,
    EventType.SLACK_WEBHOOK_RECEIVED: EventCategory.SLACK,
    
    # Deployment
    EventType.DEPLOYMENT_STARTED: EventCategory.DEPLOYMENT,
    EventType.DEPLOYMENT_COMPLETED: EventCategory.DEPLOYMENT,
    EventType.DEPLOYMENT_FAILED: EventCategory.DEPLOYMENT,
    EventType.DEPLOYMENT_ROLLBACK: EventCategory.DEPLOYMENT,
    EventType.DEPLOYMENT_FINISHED: EventCategory.DEPLOYMENT,
    EventType.DEPLOYMENT_VERIFIED: EventCategory.DEPLOYMENT,
    
    # Webhook
    EventType.WEBHOOK_RECEIVED: EventCategory.WEBHOOK,
    EventType.WEBHOOK_PROCESSED: EventCategory.WEBHOOK,
    EventType.WEBHOOK_FAILED: EventCategory.WEBHOOK,
    EventType.WEBHOOK_RETRYING: EventCategory.WEBHOOK,
}


def get_event_category(event_type: EventType) -> EventCategory:
    """Get the category for an event type.
    
    Args:
        event_type: The event type.
        
    Returns:
        The event category.
    """
    return _EVENT_CATEGORY_MAP.get(event_type, EventCategory.SYSTEM)


def get_events_by_category(category: EventCategory) -> Set[EventType]:
    """Get all event types in a category.
    
    Args:
        category: The event category.
        
    Returns:
        Set of event types in the category.
    """
    return {event_type for event_type, cat in _EVENT_CATEGORY_MAP.items() if cat == category}


def is_valid_event_type(event_type: str) -> bool:
    """Check if a string is a valid event type.
    
    Args:
        event_type: The event type string.
        
    Returns:
        True if the event type is valid.
    """
    try:
        EventType(event_type)
        return True
    except ValueError:
        return False