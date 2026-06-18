import { OmegaPlan } from "./types";
import { adversarialCheck } from "./adversary";

export function validatePlan(plan: OmegaPlan): boolean {
  const issues = adversarialCheck(plan);
  return issues.length === 0;
}
