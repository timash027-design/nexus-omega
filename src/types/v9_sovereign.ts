export interface ReasoningTrace {
  id: string;
  question: string;
  approaches: string[];
  selectedPath: string;
  confidence: number;
  failureModes: string[];
  timestamp: number;
}

export interface CausalEdge {
  id: string;
  cause: string;
  effect: string;
  mechanism: string;
  probability: number;
  conditions: string[];
  evidenceWeight: number;
}

export interface CounterfactualOutcome {
  id: string;
  decisionId: string;
  actualLoss: number;
  counterfactualGain: number;
  avoidedRisk: number;
  deltaValue: number;
}

export interface CuriosityTarget {
  id: string;
  unknown: string;
  potentialValue: number;
  researchCost: number;
  priority: number;
  status: 'QUEUED' | 'EXPLORING' | 'RESOLVED';
}

export interface SimulationUniverse {
  id: string;
  name: string;
  entities: any[];
  laws: string[];
  variables: string[];
  timelines: string[];
  outcomes: any[];
}

export interface AgentCouncil {
  id: string;
  members: string[];
  objective: string;
  consensusScore: number;
  finalDecision: string;
  status: 'DELIBERATING' | 'DECIDED';
}

export interface IntelligenceTrust {
  entityId: string;
  entityType: 'AGENT' | 'NODE' | 'STRATEGY';
  accuracy: number;
  impactScore: number;
  reliability: number;
  reputation: number;
}

export interface SovereignIntelligenceIndex {
  reasoning: number;
  discovery: number;
  causality: number;
  simulation: number;
  proof: number;
  execution: number;
  economicImpact: number;
  evolutionVelocity: number; // New metric
  compositeScore: number;
}

export type AssetType = 'DECISION' | 'STRATEGY' | 'PREDICTION' | 'AGENT' | 'SIMULATION';

export interface IntelligenceAsset {
  id: string;
  type: AssetType;
  domain: string;
  origin: {
    proofIds: string[];
    experiences: string[];
    lineage: string[];
  };
  intelligence: {
    causalModelId?: string;
    reasoningPattern?: string;
    strategyLogic: string;
    constraints: string[];
  };
  performance: {
    successRate: number;
    confidence: number;
    reuseCount: number;
    transferability: number;
  };
  value: {
    verifiedImpact: number;
    estimatedValue: number;
    generatedROI: number;
  };
  lifecycle: {
    version: string;
    status: 'DISCOVERED' | 'VALIDATED' | 'CERTIFIED' | 'DEPLOYED' | 'OPTIMIZED' | 'EVOLVED' | 'STANDARDIZED';
    mutations: string[];
    createdAt: number;
  };
}

export interface EvolutionProposal {
  id: string;
  sourceAssetId: string;
  weaknessDetected: string;
  hypothesis: string;
  proposedChange: string;
  expectedGain: number;
  simulationEvidenceHash: string;
  riskScore: number;
  status: 'PENDING' | 'SIMULATING' | 'APPROVED' | 'REJECTED' | 'IMPLEMENTED';
}

export interface FailureMemory {
  id: string;
  situation: string;
  decision: string;
  prediction: string;
  reality: string;
  deviation: number;
  rootCause: string;
  correctionRule: string;
  preventionRule: string;
  timestamp: number;
}

export interface StrategyGenome {
  id: string;
  name: string;
  conditions: string[];
  actions: string[];
  requiredAgents: string[];
  mutationHistory: string[];
  fitnessScore: number;
  version: string;
}
