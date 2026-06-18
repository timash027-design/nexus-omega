import { IntelligenceAsset } from './v9_sovereign';

export interface CapabilityMutationUnit {
  id: string;
  sourceAssetId: string;
  mutationType: string;
  capabilityAdded: string;
  performanceDelta: number;
  futureImpactScore: number; // 0-100
  adoptionThreshold: number;
  survivalProbability: number;
  timestamp: number;
}

export interface ECAMetrics {
  eca: number; // Evolution Capability Acceleration
  ecar: number; // Evolution Capability Acceleration Rate
  multiplier: number; // Evolution Multiplier
  compoundingFactor: number;
  futureCapacityEstimate: number;
  resourceEfficiency: number;
}

export interface EvolutionTrajectory {
  timestamp: number;
  eca: number;
  capacity: number;
}
