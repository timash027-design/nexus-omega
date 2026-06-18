export interface OIIXMetric {
  reasoning: number;      // 0-100
  simulation: number;     // 0-100
  execution: number;      // 0-100
  proofDensity: number;   // 0-100
  trustScore: number;     // 0-100
  adaptationRate: number; // 0-100
}

export interface BenchmarkReport {
  timestamp: number;
  score: number; // Overall OII-X
  metrics: OIIXMetric;
  version: string;
}
