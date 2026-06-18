import React from 'react';
import { Network, Database } from 'lucide-react';

export default function EnterpriseTwinRegistry() {
  const twins = [
    { name: "Global Manufacturing v4.2", status: "Active", kpi: 94.2 },
    { name: "Financial Risk Twin v1.9", status: "Simulating", kpi: 88.7 },
  ];

  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-6">
      <div className="flex items-center gap-3">
        <Database className="text-zinc-400" />
        <h2 className="text-lg font-bold text-white uppercase tracking-wider">
          Enterprise Twin Registry™
        </h2>
      </div>

      <div className="space-y-3">
        {twins.map(t => (
            <div key={t.name} className='flex justify-between items-center bg-zinc-900 border border-zinc-800 p-3 rounded'>
                <div className='text-xs font-bold text-zinc-300'>{t.name}</div>
                <div className='text-[10px] bg-emerald-900/30 text-emerald-300 px-2 py-0.5 rounded'>{t.status} | KPI: {t.kpi}</div>
            </div>
        ))}
      </div>
    </div>
  );
}
