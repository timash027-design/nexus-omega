import { EvolutionProposal, FailureMemory, IntelligenceAsset } from '../../types/v9_sovereign';

export class EvolutionEngine {
  private proposals: EvolutionProposal[] = [];
  private failureLog: FailureMemory[] = [];

  public logFailure(failure: Omit<FailureMemory, 'id' | 'timestamp'>): FailureMemory {
    const memory: FailureMemory = {
      ...failure,
      id: `FAIL-${Date.now()}`,
      timestamp: Date.now()
    };
    this.failureLog.push(memory);
    return memory;
  }

  public proposeEvolution(asset: IntelligenceAsset, weakness: string, hypothesis: string): EvolutionProposal {
    const proposal: EvolutionProposal = {
      id: `EVO-${Math.random().toString(36).substring(7).toUpperCase()}`,
      sourceAssetId: asset.id,
      weaknessDetected: weakness,
      hypothesis,
      proposedChange: `OPTIMIZE_${asset.type}_LOGIC`,
      expectedGain: 15.2,
      simulationEvidenceHash: "0x" + Math.random().toString(16).substring(2),
      riskScore: 0.12,
      status: 'PENDING'
    };
    
    this.proposals.push(proposal);
    return proposal;
  }

  public getEvolutionBacklog(): EvolutionProposal[] {
    return this.proposals;
  }

  public getFailureHistory(): FailureMemory[] {
    return this.failureLog;
  }
}
