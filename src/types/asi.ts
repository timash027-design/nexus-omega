export interface ASIProgressMetrics {
  recursiveVelocity: number; // Rate of self-improvement
  causalDepth: number;       // Depth of understood relationships
  strategicAutonomy: number; // Percentage of tasks fully autonomous
  semanticEntanglement: number; // Integration level of different domains
  logicalDensity: number;    // Compute efficiency per reasoning trace
  trustConfidence: number;   // Global verified trust score
}

export interface SystemDiagnostic {
  component: string;
  load: number;
  temperature: number;
  throughput: string;
  status: 'OPTIMAL' | 'THROTTLED' | 'HEALING' | 'ERROR';
}

export interface DirectionalTrajectory {
  id: string;
  name: string;
  baseline: number;
  current: number;
  target: number;
  eta: string;
  bottleneck: string;
}
