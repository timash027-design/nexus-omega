export interface OmegaProofObject {
  proofId: string;
  objective: { target: string };
  before: { baseline: string; inefficiency: string };
  reasoning: { alternatives: number; simulations: number; causalPaths: number };
  decision: { selectedStrategy: string };
  prediction: { expectedValue: string; confidence: number };
  execution: { status: 'pending' | 'completed' | 'failed' };
  outcome: { actualValue: string };
  calibration: { accuracy: number };
  verification: { hash: string };
}

export interface EnterpriseTwinRegistry {
  company: string;
  version: string;
  kpis: Record<string, number>;
  historicalDecisions: string[];
}
