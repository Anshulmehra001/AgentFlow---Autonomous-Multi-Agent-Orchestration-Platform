export enum AgentType {
  ORCHESTRATOR = 'orchestrator',
  RESEARCH = 'research',
  ANALYSIS = 'analysis',
  VALIDATION = 'validation',
  EXECUTION = 'execution',
}

export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  FAILED = 'failed',
  VALIDATING = 'validating',
}

export interface Task {
  id: string;
  type: string;
  description: string;
  status: TaskStatus;
  assignedAgent?: AgentType;
  input: any;
  output?: any;
  createdAt: Date;
  updatedAt: Date;
  parentTaskId?: string;
  metadata?: Record<string, any>;
}

export interface Agent {
  id: string;
  type: AgentType;
  name: string;
  capabilities: string[];
  status: 'idle' | 'busy' | 'error';
  currentTask?: string;
}

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
}

export interface WorkflowStep {
  id: string;
  agentType: AgentType;
  action: string;
  input: any;
  validation?: ValidationRule[];
  retryPolicy?: RetryPolicy;
}

export interface ValidationRule {
  type: 'schema' | 'consensus' | 'threshold' | 'custom';
  config: any;
}

export interface RetryPolicy {
  maxAttempts: number;
  backoffMs: number;
}

export interface AgentMessage {
  from: string;
  to: string;
  type: 'task' | 'result' | 'validation' | 'error';
  payload: any;
  timestamp: Date;
}

export interface ToolDefinition {
  name: string;
  description: string;
  parameters: Record<string, any>;
  execute: (params: any) => Promise<any>;
}
