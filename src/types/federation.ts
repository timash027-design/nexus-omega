export interface FederatedNode {
  patternHash: string;
  domain: string;
  confidence: number;
  industry: string;
  proofDensity: number;
  privacyLevel: 'private' | 'anonymized' | 'shared';
}

export interface IntelligenceConsensus {
  assetId: string;
  validators: string[];
  evidenceHashes: string[];
  approvalScore: number;
  status: 'pending' | 'validated' | 'promoted';
}

export interface FederationMember {
  id: string;
  name: string;
  trustScore: number;
  sharedCapabilities: string[];
}

export interface IntelligenceFederation {
  federationId: string;
  members: FederationMember[];
  trustPolicy: string;
  exchangeRules: string[];
  governanceModel: 'decentralized' | 'council-led';
}

export interface CivilizationMemory {
  globalPatterns: FederatedNode[];
  validatedStrategies: string[];
  industrySignals: { [industry: string]: number };
}
