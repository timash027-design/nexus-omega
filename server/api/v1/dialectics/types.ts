export interface Proposal {
  id: string;
  content: string;
  noveltyScore: number; // 0 to 1
  timestamp: string;
}

export interface Feedback {
  proposalId: string;
  status: 'APPROVED' | 'REJECTED' | 'MODIFIED';
  reason: string;
  riskScore: number; // 0 to 1
}
