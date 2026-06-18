
export interface Strategy {
  id: string;
  expectedValue: number;
  successProbability: number;
  risk: 'low' | 'medium' | 'high';
}

export const generateStrategies = (): Strategy[] => {
  return [
    { id: "S1", expectedValue: 12.4, successProbability: 0.86, risk: 'low' }
  ];
};
