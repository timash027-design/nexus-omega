import { CuriosityTarget } from '../../types/v9_sovereign';

export class DiscoveryFabric {
  private queue: CuriosityTarget[] = [];

  public proposeTarget(unknown: string, potentialValue: number): CuriosityTarget {
    const cost = potentialValue * 0.1;
    const priority = potentialValue / cost;
    
    const target: CuriosityTarget = {
      id: `DISC-${Math.random().toString(36).substring(7)}`,
      unknown,
      potentialValue,
      researchCost: cost,
      priority,
      status: 'QUEUED'
    };
    
    this.queue.push(target);
    return target;
  }

  public getActiveResearch(): CuriosityTarget[] {
    return this.queue;
  }
}
