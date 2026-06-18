import { OmegaProofObject } from '../../types/omega-proof';

export interface ValueImpactReport {
  proofId: string;
  roiContribution: number;
  accuracyVariance: number;
  recommendation: string;
}

export class ProofEngine {
  public static calculateImpact(proof: OmegaProofObject): ValueImpactReport {
    // Basic conversion logic (assuming numeric strings for now or simple parsing)
    const baseline = parseFloat(proof.before.baseline.replace(/[^0-9.-]+/g,""));
    const actual = parseFloat(proof.outcome.actualValue.replace(/[^0-9.-]+/g,""));
    const expected = parseFloat(proof.prediction.expectedValue.replace(/[^0-9.-]+/g,""));

    const roiContribution = ((actual - baseline) / baseline) * 100;
    const accuracyVariance = ((actual - expected) / expected) * 100;

    return {
      proofId: proof.proofId,
      roiContribution: parseFloat(roiContribution.toFixed(2)),
      accuracyVariance: parseFloat(accuracyVariance.toFixed(2)),
      recommendation: accuracyVariance > 0 ? "OPTIMIZE_STRATEGY" : "RECALIBRATE_MODEL"
    };
  }

  public static generateAutomatedReport(report: ValueImpactReport): string {
    return `
      OMEGA VALUE CERTIFICATE
      DecisionID: ${report.proofId}
      ROI Contribution: ${report.roiContribution}%
      Accuracy Variance: ${report.accuracyVariance}%
      Recommendation: ${report.recommendation}
    `.trim();
  }
}
