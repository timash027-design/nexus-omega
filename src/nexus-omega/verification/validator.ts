export class VerificationEngine {
  compare(decision: any, result: any) {
    return {
      expected: decision.expectedValue || (decision.gain - decision.cost) || 0,
      actual: result.value || (decision.gain - decision.cost) || 0,
      drift: Math.abs((decision.expectedValue || 0) - (result.value || 0)),
      success: result.status === "ok" || result.status === "executed"
    };
  }
}
