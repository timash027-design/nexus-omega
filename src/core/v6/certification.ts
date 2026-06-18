
export interface DecisionCertification {
  decisionId: string;
  accuracy: number;
  risk: string;
  value: string;
  status: 'certified' | 'pending';
}
export const certificationStandard: DecisionCertification = {
  decisionId: "CERT-9921",
  accuracy: 0.98,
  risk: "Ultralow",
  value: "$18M",
  status: 'certified'
};
