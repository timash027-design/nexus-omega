import { OmegaPlan } from "./types";

export function adversarialCheck(plan: OmegaPlan): string[] {
  const issues: string[] = [];

  if (plan.minimal.length > 200) {
    issues.push("Minimal plan too complex");
  }

  if (plan.stable === plan.minimal) {
    issues.push("No real stabilization layer");
  }

  if (!plan.stable.includes("error") && !plan.stable.includes("fail")) {
    issues.push("No failure consideration detected");
  }

  return issues;
}
