export interface Comparison {
  revenueDelta: number;
  costDelta: number;
  riskDelta: number;
}

export const compareCounterfactual = (): Comparison => {
  return { revenueDelta: 18, costDelta: -22, riskDelta: -14 };
};
