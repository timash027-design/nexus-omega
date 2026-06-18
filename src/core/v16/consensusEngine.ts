import { IntelligenceConsensus } from '../../types/federation';

export class ConsensusEngine {
  public static validate(consensus: IntelligenceConsensus): IntelligenceConsensus {
    const score = Math.random() * 100;
    return {
      ...consensus,
      approvalScore: score,
      status: score > 85 ? 'validated' : 'pending'
    };
  }

  public static promoteToFederated(consensus: IntelligenceConsensus): IntelligenceConsensus {
    if (consensus.status !== 'validated') {
      throw new Error("Cannot promote unvalidated intelligence");
    }
    return {
      ...consensus,
      status: 'promoted'
    };
  }
}
