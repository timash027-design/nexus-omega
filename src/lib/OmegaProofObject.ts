export interface OmegaProofObject {
  proofId: string;
  objective: {
    target: string;
    constraints: string[];
  };
  before: {
    baseline: string;
  };
  reasoning: {
    pathsEvaluated: number;
    simulations: number;
    assumptions: string[];
  };
  prediction: {
    expectedValue: string;
    confidence: number;
  };
  execution: {
    status: 'completed' | 'pending';
  };
  outcome: {
    actualValue: string;
  };
  verification: {
    hash: string;
  };
}
