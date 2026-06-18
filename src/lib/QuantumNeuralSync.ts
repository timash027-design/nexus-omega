import { useState, useEffect } from "react";

export interface AgentState {
  id: string;
  load: number; // 0-100
  tokens: number;
}

export interface SyncMetrics {
  latentSpaceOverlap: number;
  bottleneckRisk: string[];
  efficiency: number;
}

/**
 * Calculates inter-agent latent space representations based on load variance.
 */
export const calculateLatentSpace = (agents: AgentState[]): number => {
  if (agents.length < 2) return 1.0;
  const avg = agents.reduce((acc, curr) => acc + curr.load, 0) / agents.length;
  const variance = agents.reduce((acc, curr) => acc + Math.pow(curr.load - avg, 2), 0) / agents.length;
  // Simulation: latent space overlap decreases as variance (disparity) increases
  return Math.max(0, 1 - (variance / 1000));
};

/**
 * Identifies potential communication bottlenecks.
 */
export const identifyBottlenecks = (agents: AgentState[]): string[] => {
  return agents
    .filter((agent) => agent.load > 85)
    .map((agent) => `High traffic on agent ${agent.id}`);
};

/**
 * Hook to integrate Quantum Neural Sync intelligence.
 */
export const useQuantumSync = (agents: AgentState[]) => {
  const [metrics, setMetrics] = useState<SyncMetrics>({
    latentSpaceOverlap: 1.0,
    bottleneckRisk: [],
    efficiency: 100,
  });

  useEffect(() => {
    const overlap = calculateLatentSpace(agents);
    const risks = identifyBottlenecks(agents);
    // Efficiency simulation: overlap provides base efficiency, risks reduce it
    const efficiency = (overlap * 100) - (risks.length * 15);
    setMetrics({
      latentSpaceOverlap: overlap,
      bottleneckRisk: risks,
      efficiency: Math.max(0, parseFloat(efficiency.toFixed(2))),
    });
  }, [agents]);

  return metrics;
};
