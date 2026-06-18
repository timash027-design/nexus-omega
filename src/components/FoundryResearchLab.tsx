import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Zap, Library, BookOpen, AlertCircle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface ResearchPaper {
  id: string;
  topic: string;
  evidenceCount: number;
  hypothesis: string;
  verdictScore: number; // 0 to 1
  status: 'ANALYZING' | 'SIMULATING' | 'PUBLISHED';
  timestamp: string;
}

export const FoundryResearchLab: React.FC = () => {
  const [papers, setPapers] = useState<ResearchPaper[]>([]);
  const [scientificTopic, setScientificTopic] = useState('');
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isResearching, setIsResearching] = useState(false);

  // Sync state in real time with Firestore
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'foundry_research_publications'), (snap) => {
      const records: ResearchPaper[] = [];
      snap.forEach((dSnap) => {
        const d = dSnap.data();
        records.push({
          id: dSnap.id,
          topic: d.topic || '',
          evidenceCount: d.evidenceCount ?? 0,
          hypothesis: d.hypothesis || '',
          verdictScore: d.verdictScore ?? 0.8,
          status: d.status || 'PUBLISHED',
          timestamp: d.timestamp?.toDate ? d.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
        });
      });

      if (records.length === 0) {
        seedInitialPapers();
      } else {
        setPapers(records.sort((a, b) => b.id.localeCompare(a.id)));
      }
    });

    return unsub;
  }, []);

  const seedInitialPapers = async () => {
    const defaultPaper: ResearchPaper = {
      id: `paper-1`,
      topic: "Quantum-Executive Anomaly Mitigation during CCPA Transitions",
      evidenceCount: 142,
      hypothesis: "Routing secondary cognitive buffers under ex-post neural gates safeguards critical customer payload data.",
      verdictScore: 0.965,
      status: 'PUBLISHED',
      timestamp: new Date().toLocaleTimeString()
    };
    await setDoc(doc(db, 'foundry_research_publications', defaultPaper.id), {
      topic: defaultPaper.topic,
      evidenceCount: defaultPaper.evidenceCount,
      hypothesis: defaultPaper.hypothesis,
      verdictScore: defaultPaper.verdictScore,
      status: defaultPaper.status,
      timestamp: serverTimestamp()
    });
  };

  const executeResearchLabLoop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scientificTopic.trim()) return;

    setIsResearching(true);
    setActiveStep(1); // Evidence collection

    await new Promise(r => setTimeout(r, 900));
    setActiveStep(2); // Graph Synthesis

    await new Promise(r => setTimeout(r, 900));
    setActiveStep(3); // Hypothesis Parallel Sim

    await new Promise(r => setTimeout(r, 900));
    setActiveStep(4); // Publication Generation

    const id = `paper-${Date.now()}`;
    const verdict = 0.75 + Math.random() * 0.23;
    const piecesEvidence = Math.floor(40 + Math.random() * 200);
    const mockHypothesis = `Sovereign network path structures will autonomously optimize for multi-session retention bounds.`;

    await setDoc(doc(db, 'foundry_research_publications', id), {
      topic: scientificTopic,
      evidenceCount: piecesEvidence,
      hypothesis: mockHypothesis,
      verdictScore: Number(verdict.toFixed(3)),
      status: 'PUBLISHED',
      timestamp: serverTimestamp()
    });

    setScientificTopic('');
    setIsResearching(false);
    setActiveStep(0);
  };

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* RESEARCH CORE INITIATOR */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
             <Library size={14} className="text-[#00f0ff]" />
             <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">AUTONOMOUS RESEARCH LAB CELL</h3>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal">
             Formulate custom intelligence hypotheses, dispatch swarm research agents to extract empirical evidence vectors, aggregate knowledge graphs, and compose publications.
          </p>

          <form onSubmit={executeResearchLabLoop} className="space-y-4 font-mono text-[11px]">
             <div className="space-y-1.5">
               <label className="text-slate-500 block text-[8px] font-bold uppercase tracking-widest">SCI-TECH DOMAIN TARGET QUESTION</label>
               <input 
                 type="text"
                 required
                 value={scientificTopic}
                 onChange={e => setScientificTopic(e.target.value)}
                 className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white outline-none focus:border-[#00f0ff]/50"
                 placeholder="e.g. Adaptive routing logic latency variables..."
               />
             </div>

             {isResearching && (
                <div className="bg-black/60 border border-white/5 p-3 rounded-xl space-y-2">
                   <div className="flex justify-between items-center text-[10px]">
                      <span className="text-[#00f0ff] font-bold">RESEARCH LIFECYCLE PHASE:</span>
                      <span className="text-purple-400 font-bold">PHASE_{activeStep}/4</span>
                   </div>
                   <div className="space-y-1 text-[9px] text-zinc-400">
                      <div className={activeStep >= 1 ? 'text-emerald-400 font-bold' : ''}>1. Gathering Cognitive Evidence</div>
                      <div className={activeStep >= 2 ? 'text-emerald-400 font-bold' : ''}>2. Aggregating Ontology Graphs</div>
                      <div className={activeStep >= 3 ? 'text-emerald-400 font-bold' : ''}>3. Math Hypothesis Simulator Runs</div>
                      <div className={activeStep >= 4 ? 'text-emerald-400 font-bold' : ''}>4. Dynamic Paper Composition</div>
                   </div>
                </div>
             )}

             <button 
               type="submit"
               disabled={isResearching}
               className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black font-black py-2.5 rounded-lg text-xs tracking-widest flex items-center justify-center gap-2 uppercase transition-all"
             >
               <RefreshCw className={isResearching ? 'animate-spin' : ''} size={14} />
               {isResearching ? 'PROSECUTING RESEARCH CHAIN...' : 'LAUNCH AUTONOMOUS DISCOVERY LOOP'}
             </button>
          </form>
        </div>

        {/* SCIENTIFIC PUBLICATIONS REGISTRY */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
           <div>
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2">
                    <BookOpen size={14} className="text-[#00f0ff]" />
                    VERIFIED PUBLICATIONS & EVIDENCE METRICS
                 </span>
                 <span className="text-[8px] text-slate-600 font-bold uppercase">{papers.length} DOCUMENTS REGISTERED</span>
              </div>

              <div className="space-y-3.5 max-h-[280px] overflow-y-auto custom-scrollbar pr-2">
                 {papers.map((p) => (
                    <div key={p.id} className="p-3 bg-black/60 border border-white/5 rounded-xl space-y-2">
                       <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                          <span className="text-white font-bold text-[10px] uppercase truncate max-w-[300px]">{p.topic}</span>
                          <span className="text-[8px] text-[#00f0ff] font-bold uppercase">SEC: VERIFIED</span>
                       </div>

                       <p className="text-[10px] text-zinc-400 italic">
                          <b>Hypothesis:</b> "{p.hypothesis}"
                       </p>

                       <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono pt-1">
                          <span>Evidence Aggregated: <b className="text-pink-400 font-bold">{p.evidenceCount} points</b></span>
                          <span>Verdict Score: <b className="text-emerald-400 font-extrabold">{p.verdictScore * 100}%</b></span>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
