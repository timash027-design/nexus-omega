import React, { createContext, useContext, useState, useCallback } from 'react';

type SystemState = {
  opportunity: string | null;
  status: 'idle' | 'running' | 'complete' | 'verifying';
  report: any | null;
  audits: any[];
  workflows: any[];
  trustScore: number;
};

const OmegaContext = createContext<{
  state: SystemState;
  runSimulation: (query: string) => void;
  executeWorkflow: (task: string) => void;
  verifyDecision: (id: string) => void;
} | null>(null);

export function OmegaOrchestrator({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SystemState>({
    opportunity: null,
    status: 'idle',
    report: null,
    audits: [],
    workflows: [],
    trustScore: 98.2
  });

  const runSimulation = useCallback((query: string) => {
    setState(prev => ({ ...prev, status: 'running' }));
    setTimeout(() => {
        const report = {
            opportunity: (Math.random() * 20).toFixed(1),
            confidence: 94,
            timestamp: new Date().toISOString()
        };
        const audit = { id: `DEC-${Math.floor(Math.random() * 10000)}`, action: query, confidence: report.confidence, timestamp: new Date().toLocaleString(), verified: false };
        
        setState(prev => ({
            ...prev,
            status: 'complete',
            report,
            audits: [audit, ...prev.audits]
        }));
    }, 2000);
  }, []);

  const executeWorkflow = useCallback((task: string) => {
    setState(prev => ({
        ...prev,
        workflows: [...prev.workflows, { id: `WF-${Math.floor(Math.random() * 1000)}`, task, status: 'Executing', progress: 0 }]
    }));
    
    // Simulate execution loop
    setTimeout(() => {
        setState(prev => ({
            ...prev,
            workflows: prev.workflows.map(wf => wf.status === 'Executing' ? { ...wf, status: 'Complete', progress: 100 } : wf)
        }));
    }, 3000);
  }, []);

  const verifyDecision = useCallback((id: string) => {
    setState(prev => ({
        ...prev,
        audits: prev.audits.map(a => a.id === id ? { ...a, verified: true } : a),
        trustScore: Math.min(100, prev.trustScore + 0.1)
    }));
  }, []);

  return (
    <OmegaContext.Provider value={{ state, runSimulation, executeWorkflow, verifyDecision }}>
      {children}
    </OmegaContext.Provider>
  );
}

export const useOmega = () => {
    const context = useContext(OmegaContext);
    if (!context) throw new Error('useOmega must be used within OmegaOrchestrator');
    return context;
};
