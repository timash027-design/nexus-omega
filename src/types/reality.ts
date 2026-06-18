export interface Observation {
  id: string;
  source: string;
  timestamp: number;
  payload: any;
  confidence: number;
  tags: string[];
}

export interface Entity {
  id: string;
  type: string;
  properties: Record<string, any>;
  state: 'OPERATIONAL' | 'DEGRADED' | 'FAILED';
  lastObserved: number;
}

export interface WorldState {
  version: string;
  timestamp: number;
  entities: Entity[];
  context: {
    sector: string;
    riskLevel: number;
    stability: number;
  };
}

export interface RealityStateModel {
  observedEvents: Observation[];
  activeEntities: Entity[];
  causalMappings: string[]; // IDs to causal edges
}
