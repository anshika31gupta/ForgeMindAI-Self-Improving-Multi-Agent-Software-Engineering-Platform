export type ViewType = 
  | 'terminal'
  | 'dashboard'
  | 'projects'
  | 'tasks'
  | 'agents'
  | 'workflow'
  | 'timeline'
  | 'logs'
  | 'memory'
  | 'pitch'
  | 'settings';

export interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'idle' | 'planning' | 'generating' | 'reviewing' | 'executing' | 'error';
  color: string;
  avatar: string;
  model: string;
  temperature: number;
  tokensUsed: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done' | 'failed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTo: string; // Worker name or 'user'
}

export interface TraceStep {
  timestamp: string;
  type: 'Thought' | 'Action' | 'Response' | 'System' | 'Error';
  label: string;
  content: string;
}

export interface MemoryNode {
  id: string;
  label: string;
  type: 'active' | 'processed' | 'anomaly';
  x: number;
  y: number;
  radius: number;
  similarity: number;
  tags: string[];
  content: string;
}
