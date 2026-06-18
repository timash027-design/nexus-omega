export type AssetType = 'DECISION' | 'PREDICTION' | 'AGENT' | 'SIMULATION';

export interface IntelligenceAsset {
  id: string;
  name: string;
  type: AssetType;
  version: string;
  accuracy: number;
  valueCreated: number; 
  contributors: number;
  performanceScore: number;
  tags: string[];
  ownerId: string;
  sourceProofs: string[]; // Linked Proof IDs
  experienceNodes: string[]; // Linked Experience Node IDs
  lineage: string[]; // Parent Asset IDs
}

export interface MarketplaceListing {
  asset: IntelligenceAsset;
  price: number;
  license: 'ENTERPRISE' | 'GOVERNMENT' | 'COMMUNITY';
  status: 'ACTIVE' | 'ARCHIVED';
}

export interface EconomicMetrics {
  totalValueGenerated: number;
  activeAssets: number;
  marketVelocity: number;
  topPerformingDomain: string;
}
