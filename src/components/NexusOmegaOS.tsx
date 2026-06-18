import React, { useEffect, useState } from 'react';
import CommandCenterV5 from './CommandCenterV5';
import OmegaAgentSocietyView from './OmegaAgentSocietyView';
import OmegaSkillMarketplace from './OmegaSkillMarketplace';
import NexusExecFabricV10 from './NexusExecFabricV10';
import { NexusOmegaOrchestrator } from '../core/NexusOmegaOrchestrator';
import { Layers, Users, Cpu } from 'lucide-react';

export default function NexusOmegaOS() {
  const [subTab, setSubTab] = useState<'agents' | 'fabric'>('fabric');

  useEffect(() => {
    const orchestrator = NexusOmegaOrchestrator.getInstance();
    orchestrator.initializeSystem();
  }, []);

  return (
    <div id="nexus-omega-os-root" className="min-h-screen bg-zinc-950 p-4 md:p-8 space-y-8 text-zinc-100 selection:bg-cyan-500 selection:text-black">
      
      {/* Top OS Navigation rail */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-zinc-900/40 p-4 rounded-xl border border-zinc-900 gap-4">
        <div>
          <h1 className="text-xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
            NEXUS OMEGA OS
          </h1>
          <p className="text-xs text-zinc-400 font-mono mt-1">
            Running Universal Cognitive Singularity Interface | Core Version V100 North Star
          </p>
        </div>

        {/* Tab switch buttons */}
        <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-850 font-mono text-xs">
          <button
            onClick={() => setSubTab('fabric')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
              subTab === 'fabric'
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Execution Fabric (V10)
          </button>
          
          <button
            onClick={() => setSubTab('agents')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
              subTab === 'agents'
                ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Agent Society Control
          </button>
        </div>
      </div>

      {subTab === 'fabric' ? (
        <NexusExecFabricV10 />
      ) : (
        <div className="space-y-8">
          <CommandCenterV5 />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <OmegaAgentSocietyView />
            <OmegaSkillMarketplace />
          </div>
        </div>
      )}
    </div>
  );
}

