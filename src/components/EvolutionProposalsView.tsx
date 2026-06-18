import React, { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import { collection, onSnapshot, query, where, doc, updateDoc } from "firebase/firestore";
import { motion } from "motion/react";
import { Check, X, Database } from "lucide-react";

interface Proposal {
  id: string;
  bottleneck: string;
  proposedOptimization: {
    routing_layers: number;
    learning_rate: number;
    temperature_coeff: number;
  };
  reason: string;
  status: 'proposed' | 'accepted' | 'rejected' | 'applied';
  timestamp: any;
}

export default function EvolutionProposalsView() {
  const [proposals, setProposals] = useState<Proposal[]>([]);

  useEffect(() => {
    const q = query(collection(db, "evolution_proposals"), where("status", "==", "proposed"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Proposal));
      setProposals(data);
    });
    return unsubscribe;
  }, []);

  const handleAction = async (id: string, status: 'accepted' | 'rejected') => {
    const proposalRef = doc(db, "evolution_proposals", id);
    await updateDoc(proposalRef, { status });
  };

  return (
    <div className="panel-container p-6 rounded-lg space-y-4">
      <h3 className="text-[12px] font-black tracking-[.2em] uppercase text-gray-200 flex items-center gap-2">
        <Database size={16} className="text-[#00f0ff]" />
        System_Evolution_Proposals
      </h3>
      <div className="space-y-3">
        {proposals.length === 0 && <p className="text-[10px] text-gray-500 font-mono">No pending proposals.</p>}
        {proposals.map((proposal) => (
          <motion.div 
            key={proposal.id} 
            initial={{ opacity: 0, x: -10 }} 
            animate={{ opacity: 1, x: 0 }}
            className="p-4 bg-black/40 border border-[#00f0ff]/20 rounded-xl space-y-3"
          >
            <div className="text-[10px] text-gray-400 font-mono">Bottleneck: {proposal.bottleneck}</div>
            <div className="text-[9px] text-gray-500 font-mono">{proposal.reason}</div>
            <div className="text-[9px] text-[#00f0ff] font-mono">
              Optimization: {JSON.stringify(proposal.proposedOptimization)}
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => handleAction(proposal.id, 'accepted')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-md text-[9px] font-bold uppercase"
              >
                <Check size={10} /> Approve
              </button>
              <button 
                onClick={() => handleAction(proposal.id, 'rejected')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-md text-[9px] font-bold uppercase"
              >
                <X size={10} /> Reject
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
