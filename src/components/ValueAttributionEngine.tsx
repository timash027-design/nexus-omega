import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function ValueAttributionEngine() {
  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="text-emerald-400" />
        <h2 className="text-lg font-bold text-white uppercase tracking-wider">
          Value Attribution Engine™
        </h2>
      </div>

      <div className="text-center py-4 bg-zinc-900 rounded border border-zinc-800">
        <div className="text-zinc-500 text-[10px] uppercase font-bold">Total Attributed Economic Impact</div>
        <div className="text-3xl font-black text-emerald-400 mt-1">$42.8M</div>
      </div>
    </div>
  );
}
