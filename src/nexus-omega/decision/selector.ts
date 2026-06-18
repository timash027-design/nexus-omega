export class DecisionEngine {
  selectBest(scenarios: any[]) {
    return scenarios
      .map(s => ({
        ...s,
        score: (s.gain - s.cost) * (1 - s.risk)
      }))
      .sort((a, b) => b.score - a.score)[0];
  }
}
