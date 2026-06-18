
export interface ControlPlaneJob {
  id: string;
  agentCount: number;
  priority: 'low' | 'high';
}
export const controlPlane: ControlPlaneJob[] = [
  { id: "CP-001", agentCount: 1500, priority: 'high' }
];
