import { NXLInstruction, ExecutionContext, SandboxPolicy } from "./index";
import { EvolutionDecision } from "../decision/controlPlane";

export type ExperimentID = string;

export interface ExperimentDefinition {
  name: string;
  targetDomain: string;
  parameters: Record<string, any>;
  hypothesisId: string;
}

export interface ResourcePlan {
  allocatedWorkers: string[];
  computeUnitsAllowed: number;
}

export interface SimulationResult {
  workerId: string;
  experimentId: ExperimentID;
  success: boolean;
  score: number;
  containmentProof: string;
  stateMutations: Record<string, any>;
  logs: string[];
}

export interface EvolutionRanking {
  winnerId: string;
  rankings: Array<{ candidateId: string; score: number }>;
}

export interface EvolutionCandidate {
  id: string;
  name: string;
  score: number;
  stateMutations: Record<string, any>;
  proof: string;
}

export interface MutationReceipt {
  receiptId: string;
  candidateId: string;
  mutatedAt: string;
  status: "COMMITTED" | "ARCHIVED";
}

export interface SimulationFabricController {
  createExperiment(experiment: ExperimentDefinition): ExperimentID;
  allocateResources(experiment: ExperimentID): ResourcePlan;
  execute(experiment: ExperimentID): Promise<SimulationResult[]>;
  compare(results: SimulationResult[]): EvolutionRanking;
  commit(winner: EvolutionCandidate): MutationReceipt;
}

export class SimulationFabricControllerImpl implements SimulationFabricController {
  private experiments: Map<ExperimentID, ExperimentDefinition> = new Map();

  createExperiment(experiment: ExperimentDefinition): ExperimentID {
    const id = `EXP-V2-${Math.floor(Math.random() * 100000)}`;
    this.experiments.set(id, experiment);
    return id;
  }

  allocateResources(experimentId: ExperimentID): ResourcePlan {
    const exp = this.experiments.get(experimentId);
    if (!exp) {
      throw new Error(`Experiment not found: ${experimentId}`);
    }
    const workers = ["Pool-Sigma-A", "Pool-Sigma-B", "Pool-Lambda-X"];
    return {
      allocatedWorkers: workers,
      computeUnitsAllowed: exp.parameters.computeUnits ?? 2500,
    };
  }

  async execute(experimentId: ExperimentID): Promise<SimulationResult[]> {
    const exp = this.experiments.get(experimentId);
    if (!exp) throw new Error("Experiment definition absent.");

    const plan = this.allocateResources(experimentId);
    
    // Simulate parallel execution via distributed task graphs
    return Promise.all(
      plan.allocatedWorkers.map(async (workerId) => {
        // Wait a small random tick to simulate real processing delay
        await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 400));
        
        const success = Math.random() > 0.15;
        const randomScore = Math.floor(60 + Math.random() * 35);
        const randId = Math.floor(Math.random() * 9000);
        
        return {
          workerId,
          experimentId,
          success,
          score: success ? randomScore : 5,
          containmentProof: `CONTAIN_PROOF_WORKER_${workerId}_${Date.now()}_SIG_${randId}`,
          stateMutations: {
            REG_COMPUTE_COST: Math.floor(100 + Math.random() * 400),
            REG_STABILITY_DELTA: success ? (Math.random() * 0.1).toFixed(4) : (-Math.random() * 0.3).toFixed(4),
            REG_DISCOVERY_COMPRESSION: success ? "ENABLED" : "N/A",
          },
          logs: [
            `[STROLLER]: Launching task isolate on ${workerId}`,
            `[STROLLER]: Allocation policy: sandbox isolation strict limit: ${plan.computeUnitsAllowed} ops.`,
            `[STROLLER]: Evaluating instruction bounds...`,
            success 
              ? `[STROLLER]: Formal prover validated. Non-kinetic operations complete.`
              : `[STROLLER]: Computation fault detected. Fallback routines active.`,
          ],
        };
      })
    );
  }

  compare(results: SimulationResult[]): EvolutionRanking {
    const sorted = results
      .filter((r) => r.success)
      .map((r) => ({
        candidateId: `CAND-${r.workerId}-${Math.floor(Math.random() * 1000)}`,
        score: r.score,
      }))
      .sort((a, b) => b.score - a.score);

    return {
      winnerId: sorted[0]?.candidateId || "DEFAULT_FALLBACK",
      rankings: sorted,
    };
  }

  commit(winner: EvolutionCandidate): MutationReceipt {
    return {
      receiptId: `REC-MUT-${Math.floor(Math.random() * 1000000)}`,
      candidateId: winner.id,
      mutatedAt: new Date().toISOString(),
      status: "COMMITTED",
    };
  }
}
