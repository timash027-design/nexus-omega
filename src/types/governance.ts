export interface OmegaCertificate {
  certificateId: string;
  decisionId: string;
  issueDate: number;
  issuer: string;
  evidenceHash: string;
  reasoningScore: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  valueCertified: string;
  auditHash: string;
}

export interface GovernancePolicy {
  policyId: string;
  rules: string[];
  enforcementLevel: 'STRICT' | 'ADVISORY';
}
