import { LucideIcon } from "lucide-react";

export type AgentRole = "REASONING" | "CODING" | "RESEARCH" | "CRITIC" | "OPTIMIZER" | "MEMORY";

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  status: "IDLE" | "THINKING" | "EXECUTING" | "EVALUATING" | "OPTIMIZING";
  activeTask?: string;
  capabilities: string[];
  systemInstruction: string;
}

export interface TaskNode {
  id: string;
  type: "PLAN" | "ACTION" | "VERIFY" | "REFINE";
  label: string;
  status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
  agentId?: string;
  dependencies: string[];
  output?: any;
  error?: string;
}

export interface AREEPlan {
  id: string;
  taskId: string;
  nodes: TaskNode[];
  createdAt: string;
}

export interface ToolExecution {
  id: string;
  toolName: string;
  input: any;
  output: any;
  timestamp: string;
  durationMs: number;
}

export interface AREEMemory {
  id: string;
  type: "EPISODIC" | "SEMANTIC";
  content: string;
  tags: string[];
  timestamp: string;
  importance: number;
}

export interface ImprovementProposal {
  id: string;
  target: string; // e.g., "prompt", "route"
  original: string;
  proposed: string;
  confidence: number;
  rationale: string;
}

export interface AREESystemState {
  agents: Agent[];
  activeTasks: string[];
  recentPlans: AREEPlan[];
  toolLogs: ToolExecution[];
  memory: AREEMemory[];
  improvements: ImprovementProposal[];
  metrics: {
    successRate: number;
    avgLatency: number;
    taskThroughput: number;
    safetyScore: number;
  };
}
