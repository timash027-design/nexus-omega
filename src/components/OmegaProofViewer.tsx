import React from 'react';
import { ShieldCheck, TrendingDown, Target, BrainCircuit, FileDown } from 'lucide-react';
import { OmegaProofObject } from '../types/omega-proof';
import jsPDF from 'jspdf';

export default function OmegaProofViewer({ proof }: { proof: OmegaProofObject }) {
  const generatePdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(`Omega Proof Report: ${proof.proofId}`, 10, 10);
    doc.setFontSize(12);
    doc.text(`Objective: ${proof.objective.target}`, 10, 20);
    doc.text(`Baseline: ${proof.before.baseline}`, 10, 30);
    doc.text(`Attributed Value: ${proof.outcome.actualValue}`, 10, 40);
    doc.save(`OmegaProof_${proof.proofId}.pdf`);
  };

  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
            <ShieldCheck className="text-emerald-400" size={16}/> Proof Object: {proof.proofId}
        </h3>
        <button onClick={generatePdf} className="text-zinc-500 hover:text-emerald-400 transition-colors">
            <FileDown size={16}/>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 text-xs">
          <div className='bg-zinc-900 p-3 rounded border border-zinc-800'>
            <div className='text-zinc-500 font-bold'>Baseline</div>
            <div className='text-zinc-200'>{proof.before.baseline}</div>
          </div>
          <div className='bg-zinc-900 p-3 rounded border border-zinc-800'>
            <div className='text-zinc-500 font-bold'>Attributed Value</div>
            <div className='text-emerald-400 font-bold text-lg'>{proof.outcome.actualValue}</div>
          </div>
      </div>
      
      <div className='bg-zinc-900/50 p-3 rounded border border-zinc-800 text-[11px] font-mono'>
        <div className='text-zinc-500 mb-1'>Reasoning Depth</div>
        <div className='text-zinc-300'>Simulated {proof.reasoning.simulations.toLocaleString()} scenarios across {proof.reasoning.causalPaths} paths. Confidence { (proof.prediction.confidence * 100).toFixed(1) }%.</div>
      </div>
    </div>
  );
}
