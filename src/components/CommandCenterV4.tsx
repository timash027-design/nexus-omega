import React from 'react';
import { LayoutDashboard, Target, Zap, ShieldAlert, Cpu } from 'lucide-react';

export default function CommandCenterV4() {
  return (
    <div className="p-6 bg-zinc-950 text-white rounded-xl border border-zinc-800 space-y-6">
      <h1 className="text-2xl font-black uppercase tracking-tighter">NEXUS OMEGA v4.0 Command Center</h1>
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 border border-zinc-800 rounded bg-zinc-900 border-l-4 border-l-emerald-500">
            <Target className='text-emerald-400'/>
            <div className='font-bold mt-2'>Strategic Map</div>
        </div>
        <div className="p-4 border border-zinc-800 rounded bg-zinc-900 border-l-4 border-l-purple-500">
            <Zap className='text-purple-400'/>
            <div className='font-bold mt-2'>Simulation Engine</div>
        </div>
        <div className="p-4 border border-zinc-800 rounded bg-zinc-900 border-l-4 border-l-blue-500">
            <Cpu className='text-blue-400'/>
            <div className='font-bold mt-2'>Agent Network</div>
        </div>
        <div className="p-4 border border-zinc-800 rounded bg-zinc-900 border-l-4 border-l-amber-500">
            <ShieldAlert className='text-amber-400'/>
            <div className='font-bold mt-2'>Value Dashboard</div>
        </div>
      </div>
    </div>
  );
}
