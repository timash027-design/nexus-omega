import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Shield, HelpCircle, Activity, Heart, Eye } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface TwinMetrics {
  decisionsCount: number;
  riskTolerance: number;
  strategicVision: number;
  complianceRatio: number;
}

export const FoundryExecutiveTwin: React.FC = () => {
  const [metrics, setMetrics] = useState<TwinMetrics>({
    decisionsCount: 142,
    riskTolerance: 0.65,
    strategicVision: 0.88,
    complianceRatio: 0.95
  });

  const [promptDecision, setPromptDecision] = useState('');
  const [twinRecommendation, setTwinRecommendation] = useState('');
  const [loadingSuggestion, setLoadingSuggestion] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'executive_twin_metrics', 'primary_twin'), (docSnap) => {
      if (docSnap.exists()) {
        setMetrics(docSnap.data() as TwinMetrics);
      } else {
        saveMetrics(metrics);
      }
    });
    return unsub;
  }, []);

  const saveMetrics = async (m: TwinMetrics) => {
    await setDoc(doc(db, 'executive_twin_metrics', 'primary_twin'), {
      ...m,
      updatedAt: serverTimestamp()
    });
  };

  const handleSliderChange = (key: keyof TwinMetrics, val: number) => {
    const updated = { ...metrics, [key]: val };
    setMetrics(updated);
    saveMetrics(updated);
  };

  const generateTwinResponse = () => {
    if (!promptDecision.trim()) return;
    setLoadingSuggestion(true);
    setTwinRecommendation('');

    // Formulate deterministic advice based on twin configuration
    setTimeout(() => {
      const risk = metrics.riskTolerance;
      const strategy = metrics.strategicVision;
      
      let verdict = '';
      if (risk > 0.75) {
        verdict = `RECOMMENDATION [AGGRESSIVE EXPANSION]: Leverage dynamic arbitrage matrices. Push capital offsets directly into market indexes.`;
      } else if (risk < 0.35) {
        verdict = `RECOMMENDATION [CONSERVATIVE PROFILE]: Block high-yield derivatives. Retain 80% liquid assets in standard Sovereign-F1 collateral pools.`;
      } else {
        verdict = `RECOMMENDATION [BALANCED CRITERIA]: Execute standard hedged positions with 10% tolerance bounds on external currency swings.`;
      }

      setTwinRecommendation(`${verdict} (Aligned with ${Math.round(strategy * 100)}% Strategic Vision configuration)`);
      setLoadingSuggestion(false);
    }, 1000);
  };

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CHARACTERISTICS / ALIGNMENT TUNING */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
             <User size={14} className="text-[#00f0ff]" />
             <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">EXECUTIVE DIGITAL TWIN CONFIG</h3>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal">
             Define risk models, preferences, strategic limits, and ex-post thresholds to align your virtual executive clone.
          </p>

          <div className="space-y-4 pt-2">
             <div className="space-y-1.5">
               <div className="flex justify-between text-[10px]">
                 <span className="text-slate-400">RISK APPETITE</span>
                 <span className="text-purple-400 font-bold">{Math.round(metrics.riskTolerance * 100)}%</span>
               </div>
               <input 
                 type="range"
                 min="0"
                 max="1"
                 step="0.05"
                 value={metrics.riskTolerance}
                 onChange={e => handleSliderChange('riskTolerance', Number(e.target.value))}
                 className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
               />
             </div>

             <div className="space-y-1.5">
               <div className="flex justify-between text-[10px]">
                 <span className="text-slate-400">STRATEGIC HORIZON</span>
                 <span className="text-yellow-400 font-bold">{Math.round(metrics.strategicVision * 100)}% LONG-TERM</span>
               </div>
               <input 
                 type="range"
                 min="0.1"
                 max="1"
                 step="0.05"
                 value={metrics.strategicVision}
                 onChange={e => handleSliderChange('strategicVision', Number(e.target.value))}
                 className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
               />
             </div>

             <div className="space-y-1.5">
               <div className="flex justify-between text-[10px]">
                 <span className="text-slate-400">COMPLIANCE RIGIDITY</span>
                 <span className="text-emerald-400 font-bold">{Math.round(metrics.complianceRatio * 100)}% GDPR</span>
               </div>
               <input 
                 type="range"
                 min="0.5"
                 max="1"
                 step="0.05"
                 value={metrics.complianceRatio}
                 onChange={e => handleSliderChange('complianceRatio', Number(e.target.value))}
                 className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
               />
             </div>
          </div>
        </div>

        {/* INTERACTIVE RECOMMENDATION PLAYGROUND */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
           <div className="space-y-4">
              <span className="text-xs font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
                 <Shield size={14} className="text-[#00f0ff]" />
                 EXECUTIVE BEHAVIOR SIMULATOR
              </span>

              <textarea 
                value={promptDecision}
                onChange={e => setPromptDecision(e.target.value)}
                placeholder="Insert corporate execution plan, budget variance proposal or strategic pivot roadmap draft..."
                className="w-full bg-black/60 border border-white/5 rounded-xl p-3 text-xs outline-none focus:border-[#00f0ff]/50 min-h-[90px] font-mono resize-none leading-relaxed"
              />

              <button 
                onClick={generateTwinResponse}
                className="bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30 px-4 py-2 rounded font-black tracking-widest text-[9px] uppercase transition-all"
              >
                {loadingSuggestion ? 'TUNING COGNITION VECTORS...' : 'CONSULT VIRTUAL TWIN CLONE'}
              </button>

              <AnimatePresence mode="wait">
                {twinRecommendation && (
                   <motion.div 
                     initial={{ opacity: 0, y: 5 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0 }}
                     className="p-4 bg-purple-500/10 border border-purple-500/20 text-purple-200 rounded-lg leading-relaxed font-bold tracking-wide"
                   >
                     {twinRecommendation}
                   </motion.div>
                )}
              </AnimatePresence>
           </div>
        </div>
      </div>
    </div>
  );
};
