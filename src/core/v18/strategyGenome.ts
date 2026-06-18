import { StrategyGenome, StrategyGene } from '../../types/evolution';

export class StrategyGenomeEngine {
  public static mutate(genome: StrategyGenome): StrategyGenome {
    const mutatedGenes = genome.genes.map(gene => ({
      ...gene,
      value: gene.value + (Math.random() - 0.5) * gene.mutationRate
    }));

    return {
      ...genome,
      id: `STRAT-${Date.now()}`,
      version: `${parseFloat(genome.version) + 0.1}`,
      genes: mutatedGenes,
      parentIterationId: genome.id,
      generation: genome.generation + 1
    };
  }

  public static crossover(parentA: StrategyGenome, parentB: StrategyGenome): StrategyGenome {
    const combinedGenes: StrategyGene[] = parentA.genes.map((gene, index) => {
      return Math.random() > 0.5 ? gene : parentB.genes[index];
    });

    return {
      id: `HYBRID-${Date.now()}`,
      name: `Hybrid ${parentA.name}-${parentB.name}`,
      version: "1.0-alpha",
      genes: combinedGenes,
      generation: Math.max(parentA.generation, parentB.generation) + 1
    };
  }
}
