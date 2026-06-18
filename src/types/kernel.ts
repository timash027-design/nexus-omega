import { WorldState } from './reality';
import { CuriosityTarget } from './v9_sovereign';
import { StrategyGenome } from './evolution';

export interface KernelObjective {
  id: string;
  target: string;
  priority: number;
  status: 'PENDING' | 'ACTIVE' | 'COMPLETED' | 'FAILED';
  deadline: number;
}

export interface KernelConstraint {
  id: string;
  type: 'PRIVACY' | 'RESOURCE' | 'SAFETY' | 'LEGAL';
  description: string;
  isStrict: boolean;
}

export interface KernelState {
  kernelId: string;
  reality: WorldState;
  objectives: KernelObjective[];
  knowledge: {
    activeResearch: CuriosityTarget[];
    strategyGenomes: StrategyGenome[];
  };
  agents: {
    total: number;
    active: number;
    tasksPerAgent: Record<string, number>;
  };
  constraints: KernelConstraint[];
  optimizationTarget: 'INTELLIGENCE_ACCUMULATION' | 'ECONOMIC_IMPACT' | 'SYSTEM_RESILIENCE';
  uptime: number;
}
