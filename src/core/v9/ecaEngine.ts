import { ECAMetrics, CapabilityMutationUnit, EvolutionTrajectory } from '../../types/eca';
import { IntelligenceAsset } from '../../types/v9_sovereign';

export class ECAEngine {
  private mutations: CapabilityMutationUnit[] = [];
  private history: EvolutionTrajectory[] = [];
  private currentMetrics: ECAMetrics;

  constructor() {
    this.currentMetrics = {
      eca: 14.2,
      ecar: 2.1,
      multiplier: 3.8,
      compoundingFactor: 1.15,
      futureCapacityEstimate: 850000000,
      resourceEfficiency: 0.92
    };

    // Seed some history
    for (let i = 0; i < 10; i++) {
      this.history.push({
        timestamp: Date.now() - (10 - i) * 86400000,
        eca: 10 + i * 0.45,
        capacity: 500000000 + i * 35000000
      });
    }
  }

  public registerMutation(asset: IntelligenceAsset, capability: string): CapabilityMutationUnit {
    const mutation: CapabilityMutationUnit = {
      id: `CMU-${Math.random().toString(36).substring(7).toUpperCase()}`,
      sourceAssetId: asset.id,
      mutationType: 'CAPABILITY_EXPANSION',
      capabilityAdded: capability,
      performanceDelta: 0.05 + Math.random() * 0.1,
      futureImpactScore: 75 + Math.random() * 20,
      adoptionThreshold: 0.4,
      survivalProbability: 0.88,
      timestamp: Date.now()
    };

    this.mutations.push(mutation);
    this.updateMetrics();
    return mutation;
  }

  private updateMetrics() {
    // Simulated dynamic calculation
    this.currentMetrics.eca += 0.05;
    this.currentMetrics.ecar += 0.01;
    this.currentMetrics.futureCapacityEstimate += 1000000;
    
    this.history.push({
      timestamp: Date.now(),
      eca: this.currentMetrics.eca,
      capacity: this.currentMetrics.futureCapacityEstimate
    });
    
    if (this.history.length > 20) this.history.shift();
  }

  public getMetrics(): ECAMetrics {
    return this.currentMetrics;
  }

  public getHistory(): EvolutionTrajectory[] {
    return this.history;
  }

  public getMutations(): CapabilityMutationUnit[] {
    return this.mutations;
  }
}
