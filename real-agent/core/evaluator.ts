export interface EvalScore {
  value: number;
  stability: number;
  cost: number;
  global: number;
}

export function evaluate(result: any): EvalScore {
  const size = JSON.stringify(result).length;
  const success = !result?.error;

  const value = success ? 85 : 30;
  const stability = success ? 90 : 40;
  const cost = Math.max(10 - size * 0.0001, 1);

  // Determinisic formula pairing stability and values with weights
  const global =
    0.40 * value +
    0.40 * stability +
    0.20 * (cost * 10); // scale up cost for global ratio alignment

  return { value, stability, cost, global };
}
