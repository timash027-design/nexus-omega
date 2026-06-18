import { CivilizationMemory as CivilizationMemoryType, FederatedNode } from '../../types/federation';

export class CivilizationMemoryManager {
  private memory: CivilizationMemoryType;

  constructor() {
    this.memory = {
      globalPatterns: [],
      validatedStrategies: [],
      industrySignals: {}
    };
  }

  public integratePattern(node: FederatedNode) {
    this.memory.globalPatterns.push(node);
    this.memory.industrySignals[node.industry] = (this.memory.industrySignals[node.industry] || 0) + 1;
  }

  public getMemory() {
    return this.memory;
  }
}
