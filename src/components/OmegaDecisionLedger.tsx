import React, { useState, useMemo, useEffect } from 'react';
import { ShieldCheck, Search, FileCheck, RotateCcw, Trash2 } from 'lucide-react';
import { OmegaProofObject } from '../lib/OmegaProofObject';
import { CertificationEngine } from '../core/v19/certificationEngine';

// Mock verification function
const verifyIntegrity = (proof: OmegaProofObject) => {
  return proof.verification.hash.startsWith('0x');
};

export default function OmegaDecisionLedger({ 
  initialProofs,
  onRestoreState,
  onDeleteSnapshot
}: { 
  initialProofs: OmegaProofObject[];
  onRestoreState?: (meta: any) => void;
  onDeleteSnapshot?: (proofId: string) => void;
}) {
  const [proofs, setProofs] = useState<OmegaProofObject[]>(initialProofs);
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setProofs(initialProofs);
  }, [initialProofs]);

  const filteredProofs = useMemo(() => {
    return proofs.filter(p => {
      const matchesTab = filter === 'all' || 
                         (filter === 'completed' && p.execution.status === 'completed') ||
                         (filter === 'pending' && p.execution.status === 'pending');
      const matchesSearch = p.proofId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.objective.target.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [proofs, filter, searchTerm]);

  const handleCreateCert = (p: OmegaProofObject) => {
    const cert = CertificationEngine.generateCertificate(p);
    alert(`OMEGA CERTIFICATE ISSUED\nID: ${cert.certificateId}\nValue: ${cert.valueCertified}\nAudit Hash: ${cert.auditHash}`);
  };

  return (
    <div className="p-6 bg-zinc-950 text-white rounded-xl border border-zinc-900 space-y-6">
      <h2 className="text-xl font-bold uppercase tracking-tight">Omega Decision Ledger</h2>
      
      <div className="flex gap-4">
        <div className="flex bg-zinc-900 rounded-lg p-1">
          {['all', 'completed', 'pending'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f as any)} 
              className={`px-4 py-2 rounded text-sm ${filter === f ? 'bg-zinc-800' : ''}`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex-1 relative">
            <Search className="absolute left-3 top-2.5 text-zinc-500" size={16}/>
            <input 
                type="text" 
                placeholder="Search historical outcomes..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded p-2 pl-10 text-sm focus:border-amber-500/50 outline-none"
            />
        </div>
      </div>

      <div className="space-y-3">
        {filteredProofs.map((p) => (
          <div key={p.proofId} className="p-5 bg-zinc-900/50 border border-zinc-800 rounded-2xl flex justify-between items-center group hover:border-zinc-700 transition-all">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="font-mono text-zinc-500 text-[10px]">{p.proofId}</span>
                <span className="text-xs font-bold">{p.objective.target}</span>
              </div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest">
                PREDICTION: {p.prediction.expectedValue} // CONFIDENCE: {(p.prediction.confidence * 100).toFixed(1)}%
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {p.proofId.startsWith('PF-SNAP-') && onRestoreState && (p as any).snapshotMeta && (
                <button 
                  onClick={() => onRestoreState((p as any).snapshotMeta)}
                  className="px-3 py-1 bg-[#00f0ff] text-black hover:bg-cyan-400 rounded-lg transition text-[10px] font-bold flex items-center gap-2 uppercase tracking-wider"
                  title="Restore this layout, workspace, and telemetry filter state"
                >
                  <RotateCcw size={14} /> Restore
                </button>
              )}
              {p.proofId.startsWith('PF-SNAP-') && onDeleteSnapshot && (
                <button 
                  onClick={() => onDeleteSnapshot(p.proofId)}
                  className="p-1 text-zinc-500 hover:text-red-500 rounded-lg transition-colors"
                  title="Delete this snapshot"
                >
                  <Trash2 size={14} />
                </button>
              )}
              <button 
                onClick={() => alert(`Integrity check: ${verifyIntegrity(p) ? 'VALID 🛡️' : 'CORRUPTED ⚠️'}`)}
                className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition text-[10px] font-bold flex items-center gap-2 uppercase tracking-wider"
              >
                <ShieldCheck size={14} className="text-emerald-500" /> Verify
              </button>
              <button 
                onClick={() => handleCreateCert(p)}
                className="px-3 py-1 bg-amber-500 text-black hover:bg-amber-400 rounded-lg transition text-[10px] font-bold flex items-center gap-2 uppercase tracking-wider"
              >
                <FileCheck size={14} /> Certificate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
