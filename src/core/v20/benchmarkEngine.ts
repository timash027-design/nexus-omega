import { OIIXMetric, BenchmarkReport } from '../../types/benchmarks';

export class BenchmarkEngine {
  public static calculateOIIX(metrics: OIIXMetric): number {
    const weights = {
      reasoning: 0.2,
      simulation: 0.15,
      execution: 0.15,
      proofDensity: 0.2,
      trustScore: 0.2,
      adaptationRate: 0.1
    };

    return (
      metrics.reasoning * weights.reasoning +
      metrics.simulation * weights.simulation +
      metrics.execution * weights.execution +
      metrics.proofDensity * weights.proofDensity +
      metrics.trustScore * weights.trustScore +
      metrics.adaptationRate * weights.adaptationRate
    );
  }

  public static generateReport(metrics: OIIXMetric, version: string): BenchmarkReport {
    return {
      timestamp: Date.now(),
      score: this.calculateOIIX(metrics),
      metrics,
      version
    };
  }
}
