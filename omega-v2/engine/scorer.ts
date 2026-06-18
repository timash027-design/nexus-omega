import { OmegaScore } from "./types";

export function computeScore(input: Omit<OmegaScore, "global">): OmegaScore {
  const global =
    0.30 * input.valueDelivered +
    0.25 * input.stability +
    0.20 * input.costEfficiency +
    0.15 * input.complexityPenalty +
    0.10 * input.maintainability;

  return { ...input, global };
}
