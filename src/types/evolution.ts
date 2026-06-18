export interface StrategyGene {
  id: string;
  trait: string;
  value: number;
  mutationRate: number;
}

export interface StrategyGenome {
  id: string;
  name: string;
  version: string;
  genes: StrategyGene[];
  parentIterationId?: string;
  generation: number;
}

export interface ExperienceNode {
  id: string;
  type: 'SUCCESS' | 'FAILURE' | 'ANOMALY';
  context: string;
  actionTaken: string;
  outcomeMetric: number;
  timestamp: number;
  tags: string[];
}

export interface ExperienceEdge {
  fromId: string;
  toId: string;
  relationship: 'CAUSED_BY' | 'LEARNED_FROM' | 'PREVENTS';
  weight: number;
}

export interface ExperienceGraph {
  nodes: ExperienceNode[];
  edges: ExperienceEdge[];
}
