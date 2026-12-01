/**
 * NEXUS Ω∞ Sovereign Integrity & Evolution Control Plane (SIECP)
 * Types & Contracts — v0.1.0-DRAFT
 * SPECIFICATION → IMPLEMENTATION SKELETON
 * Status: NOT_PROVEN | NOT CERTIFIED | NO RUNTIME EXECUTION YET
 */

export type EpistemicStatus =
  | 'VERIFIED'
  | 'PARTIALLY_VERIFIED'
  | 'INDEPENDENTLY_VALIDATED'
  | 'REALITY_VALIDATED'
  | 'SIMULATED'
  | 'SYNTHETIC'
  | 'UNKNOWN'
  | 'BLOCKED'
  | 'FAILED'
  | 'NOT_PROVEN'
  | 'ABSTAINED';

export type InterrogationQuestionId =
  | 'AUTHORITY_UNIQUENESS'
  | 'EXECUTOR_EXISTENCE'
  | 'AUTHORIZATION_PRECISION'
  | 'DATA_RELIABILITY_RECENCY'
  | 'INDEPENDENT_VERIFIABILITY'
  | 'CAPABILITY_INTERFERENCE'
  | 'RECOVERABILITY'
  | 'PERFORMANCE_REPRODUCIBILITY';

export interface InterrogationQuestion {
  id: InterrogationQuestionId;
  fr: string;
  en: string;
}

export const PERMANENT_QUESTIONS: InterrogationQuestion[] = [
  {
    id: 'AUTHORITY_UNIQUENESS',
    fr: 'Existe-t-il plusieurs composants qui prétendent être la même autorité ?',
    en: 'Are multiple components claiming the same authority?',
  },
  {
    id: 'EXECUTOR_EXISTENCE',
    fr: 'Une action possède-t-elle réellement un exécuteur ?',
    en: 'Does an action actually possess an executor?',
  },
  {
    id: 'AUTHORIZATION_PRECISION',
    fr: "L'exécuteur est-il autorisé pour cette action précise ?",
    en: 'Is the executor authorized for this exact action?',
  },
  {
    id: 'DATA_RELIABILITY_RECENCY',
    fr: 'Les données utilisées sont-elles suffisamment fiables et récentes ?',
    en: 'Are the data used sufficiently reliable and recent?',
  },
  {
    id: 'INDEPENDENT_VERIFIABILITY',
    fr: 'Le résultat est-il vérifiable indépendamment ?',
    en: 'Is the result independently verifiable?',
  },
  {
    id: 'CAPABILITY_INTERFERENCE',
    fr: 'Une modification a-t-elle affaibli une autre capacité ?',
    en: 'Has a modification weakened another capability?',
  },
  {
    id: 'RECOVERABILITY',
    fr: 'Le système peut-il revenir à un état stable après un échec ?',
    en: 'Can the system return to a stable state after failure?',
  },
  {
    id: 'PERFORMANCE_REPRODUCIBILITY',
    fr: 'Les performances annoncées sont-elles reproduites ?',
    en: 'Are the announced performances reproduced?',
  },
];

export interface Claim {
  questionId: InterrogationQuestionId;
  answer: string;
  status: EpistemicStatus;
  evidenceRefs: string[];
  uncertaintyNotes?: string;
}

export interface Contradiction {
  type: 'AUTHORITY_COLLISION' | 'MISSING_EXECUTOR' | 'UNAUTHORIZED' | 'STALE_DATA' | 'UNVERIFIABLE' | 'REGRESSION' | 'IRRECOVERABLE' | 'PERFORMANCE_DIVERGENCE' | 'OTHER';
  description: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  relatedClaimIds?: string[];
}

export interface EvolutionProposal {
  id: string;
  description: string;
  reversible: boolean;
  rollbackPlan: string;
  humanApprovalRequired: true; // always true in v0.1
  status: 'PROPOSED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'ABSTAINED';
}

export interface SIECPCycleRecord {
  cycleId: string;
  timestamp: string; // ISO UTC
  interrogationSet: InterrogationQuestionId[];
  observations: Record<string, unknown>;
  claims: Claim[];
  uncertaintyVector: Record<InterrogationQuestionId, EpistemicStatus>;
  contradictions: Contradiction[];
  evolutionProposal?: EvolutionProposal;
  reproductionHash: string;
  independentValidationStatus: 'NOT_PERFORMED' | 'PENDING' | 'PASSED' | 'FAILED';
  siecpVersion: string;
}

export interface AuthorityClaim {
  authorityId: string;
  componentId: string;
  scope: string;
  claimedAt: string;
}

export interface ExecutorBinding {
  actionId: string;
  executorId: string;
  authorized: boolean;
  authorizationEvidence: string[];
}
