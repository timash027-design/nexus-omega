export interface WorldState {
  market: { trend: 'growth' | 'decline' | 'stable'; risk: number };
  operations: { capacity: number };
  resources: { constraint: 'low' | 'medium' | 'high' };
}

export const initialState: WorldState = {
  market: { trend: 'growth', risk: 0.21 },
  operations: { capacity: 0.87 },
  resources: { constraint: 'medium' }
};
