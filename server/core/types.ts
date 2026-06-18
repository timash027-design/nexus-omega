
export type TaskStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'ROLLED_BACK';

export interface Task {
  id: string;
  name: string;
  agentId?: string;
  status: TaskStatus;
  input: any;
  output?: any;
  error?: string;
  dependencies: string[]; // IDs of tasks that must complete first
  metadata: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface TaskResult {
  success: boolean;
  output?: any;
  error?: string;
}

export interface AgentMetric {
  performance: number;
  accuracy: number;
  stability: number;
  security: number;
  cost: number;
}

export interface Agent {
  id: string;
  role: string;
  capabilities: string[];
  execute(task: Task, context: ExecutionContext): Promise<TaskResult>;
  evaluate(): AgentMetric;
}

export interface ExecutionContext {
  sessionId: string;
  memory: MemoryFabricInterface;
  getTaskResult(taskId: string): any;
}

export interface MemoryFabricInterface {
  store(key: string, value: any, ttl?: number): Promise<void>;
  retrieve(key: string): Promise<any>;
  search(query: string, limit?: number): Promise<any[]>;
  consolidate(): Promise<void>;
}

export interface SimulationState {
  isSovereign: boolean;
  activeAgents: string[];
  metrics: Record<string, number>;
  lastUpdate: string;
}
