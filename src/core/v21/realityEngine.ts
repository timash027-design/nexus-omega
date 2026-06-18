import { Observation, Entity, WorldState } from '../../types/reality';

export class RealityEngine {
  private observations: Observation[] = [];
  private entities: Entity[] = [];

  public ingest(source: string, data: any): Observation {
    const obs: Observation = {
      id: `OBS-${Date.now()}`,
      source,
      timestamp: Date.now(),
      payload: data,
      confidence: 0.95,
      tags: Object.keys(data)
    };
    this.observations.push(obs);
    return obs;
  }

  public reconstructContext(): WorldState {
    return {
      version: "v1.0",
      timestamp: Date.now(),
      entities: this.entities,
      context: {
        sector: "industrial_nexus",
        riskLevel: 0.12,
        stability: 0.98
      }
    };
  }

  public updateEntity(id: string, updates: Partial<Entity>) {
    const entity = this.entities.find(e => e.id === id);
    if (entity) {
      Object.assign(entity, updates, { lastObserved: Date.now() });
    } else {
      this.entities.push({
        id,
        type: 'GENERIC_ASSET',
        properties: {},
        state: 'OPERATIONAL',
        lastObserved: Date.now(),
        ...updates
      });
    }
  }
}
