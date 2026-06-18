export interface OmegaIntelligenceMetrics {
  version: string;
  reasoning: number;
  simulation: number;
  accuracy: number;
  economicDiscovery: number;
  trustScore: number;
}

export const historicalMetrics: OmegaIntelligenceMetrics[] = [
  { version: 'v1.0', reasoning: 75, simulation: 68, accuracy: 72, economicDiscovery: 70, trustScore: 78 },
  { version: 'v2.0', reasoning: 82, simulation: 79, accuracy: 80, economicDiscovery: 81, trustScore: 85 },
  { version: 'v3.0', reasoning: 89, simulation: 88, accuracy: 87, economicDiscovery: 89, trustScore: 92 },
  { version: 'v4.0', reasoning: 94, simulation: 93, accuracy: 91, economicDiscovery: 95, trustScore: 96 },
  { version: 'v5.0', reasoning: 96, simulation: 97, accuracy: 94, economicDiscovery: 97, trustScore: 99 },
];
