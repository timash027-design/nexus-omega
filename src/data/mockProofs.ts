import { OmegaProofObject } from '../lib/OmegaProofObject';

export const mockProofs: OmegaProofObject[] = [
  {
    proofId: 'PF-001',
    objective: { target: 'Optimize Supply Chain Cost', constraints: ['Budget < 1M', 'Timeline < 3mos'] },
    before: { baseline: '$12.0M' },
    reasoning: { pathsEvaluated: 1248, simulations: 250000, assumptions: ['Stable demand'] },
    prediction: { expectedValue: '$8.4M', confidence: 0.94 },
    execution: { status: 'completed' },
    outcome: { actualValue: '$8.6M' },
    verification: { hash: '0xabc123456789' }
  },
  {
    proofId: 'PF-002',
    objective: { target: 'Reduce Energy Consumption', constraints: ['Net Zero', 'Efficiency > 15%'] },
    before: { baseline: '$5.0M' },
    reasoning: { pathsEvaluated: 850, simulations: 150000, assumptions: ['Grid parity'] },
    prediction: { expectedValue: '$4.1M', confidence: 0.91 },
    execution: { status: 'pending' },
    outcome: { actualValue: '' },
    verification: { hash: '0xdef987654321' }
  }
];
