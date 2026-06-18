export class SimulationEngine {
  generate(context: any, iterations = 1000) {
    const results = [];

    for (let i = 0; i < iterations; i++) {
      results.push({
        cost: context.baseCost * (0.8 + Math.random() * 0.4),
        gain: context.baseGain * (0.8 + Math.random() * 0.5),
        risk: Math.random()
      });
    }

    return results;
  }
}
