import { ExperienceGraph, ExperienceNode, ExperienceEdge } from '../../types/evolution';

export class ExperienceGraphManager {
  private graph: ExperienceGraph = { nodes: [], edges: [] };

  public recordExperience(node: ExperienceNode) {
    this.graph.nodes.push(node);
    // Auto-link logic for simplicity
    if (this.graph.nodes.length > 1) {
      const lastNode = this.graph.nodes[this.graph.nodes.length - 2];
      this.graph.edges.push({
        fromId: lastNode.id,
        toId: node.id,
        relationship: node.type === 'SUCCESS' ? 'LEARNED_FROM' : 'CAUSED_BY',
        weight: 0.8
      });
    }
  }

  public findRelatedExperiences(tags: string[]): ExperienceNode[] {
    return this.graph.nodes.filter(n => n.tags.some(t => tags.includes(t)));
  }

  public getGraphState() {
    return this.graph;
  }
}
