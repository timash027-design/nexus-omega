
export interface Scenario {
  id: string;
  name: string;
  probability: number;
}

export const matrix: Scenario[] = Array.from({ length: 10 }, (_, i) => ({
  id: `SCN-${i}`,
  name: `Simulation Scenario ${i + 1}`,
  probability: Math.random()
}));

export const runStressTest = () => {
    return "STRESS_TEST_COMPLETE";
}
