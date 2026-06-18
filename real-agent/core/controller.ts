import { plan } from "./planner";
import { execute } from "./executor";
import { evaluate, EvalScore } from "./evaluator";

export interface ControllerResult {
  input: string;
  results: Array<{
    tool: string;
    args: any[];
    output: any;
    score: EvalScore;
  }>;
  best: {
    tool: string;
    args: any[];
    output: any;
    score: EvalScore;
  };
}

export async function run(input: string): Promise<ControllerResult> {
  const actions = plan(input);
  const results: any[] = [];

  for (const action of actions) {
    const output = await execute(action);
    const score = evaluate(output);

    results.push({
      tool: action.tool,
      args: action.args,
      output,
      score
    });
  }

  // Handle fallback if no results could be processed
  if (results.length === 0) {
    throw new Error("No planned actions could be formed or executed");
  }

  // Find result with the highest global performance and stability ratio
  const best = results.reduce((a, b) =>
    a.score.global > b.score.global ? a : b
  , results[0]);

  return {
    input,
    results,
    best
  };
}
