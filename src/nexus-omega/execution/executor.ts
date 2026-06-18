export class ExecutionEngine {
  async run(decision: any) {
    if (decision.type === "http") {
      // return await fetch(decision.endpoint, decision.payload);
      return { status: "executed", decision, type: "http" }; // Mocked for sandbox
    }

    if (decision.type === "workflow") {
      return this.runWorkflow(decision.steps);
    }

    return { status: "executed", decision };
  }

  runWorkflow(steps: any[]) {
    return steps.map(s => ({ step: s, status: "done" }));
  }
}
