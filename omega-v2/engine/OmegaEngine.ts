import { OmegaInput, OmegaPlan, OmegaScore } from "./types";
import { computeScore } from "./scorer";
import { validatePlan } from "./validator";

export class OmegaEngine {
  private baselineScore: OmegaScore | null = null;

  run(input: OmegaInput) {
    const plan = this.generatePlan(input);

    const valid = validatePlan(plan);
    if (!valid) {
      return {
        status: "REJECTED_BY_RED_TEAM",
        plan
      };
    }

    const score = this.evaluate(plan);

    if (this.baselineScore && score.global < this.baselineScore.global) {
      return {
        status: "ROLLBACK",
        score,
        reason: "Worse than baseline"
      };
    }

    this.baselineScore = score;

    return {
      status: "ACCEPTED",
      plan,
      score
    };
  }

  private generatePlan(input: OmegaInput): OmegaPlan {
    return {
      minimal: `Minimal solution for: ${input.objective}`,
      stable: `Stable version with error handling for: ${input.objective}`,
      optimized: `Optimized version for: ${input.objective}`
    };
  }

  private evaluate(plan: OmegaPlan): OmegaScore {
    return computeScore({
      valueDelivered: 70,
      stability: 75,
      costEfficiency: 65,
      complexityPenalty: 80,
      maintainability: 70
    });
  }
}
