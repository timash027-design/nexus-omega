export interface Agent {
  name: string;
  skill: string;
  trustScore: number;
}

export const agents: Agent[] = [
  { name: "CEO_Agent", skill: "Governance", trustScore: 0.99 },
  { name: "Research_Agent", skill: "Discovery", trustScore: 0.95 }
];
