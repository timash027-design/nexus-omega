export type OmegaInput = {
  objective: string;
  constraints?: string[];
};

export type OmegaPlan = {
  minimal: string;
  stable: string;
  optimized?: string;
};

export type OmegaScore = {
  valueDelivered: number;
  stability: number;
  costEfficiency: number;
  complexityPenalty: number;
  maintainability: number;
  global: number;
};
