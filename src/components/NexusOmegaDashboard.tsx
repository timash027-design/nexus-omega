import React from "react";
import CommandCenterV6 from "./CommandCenterV6";
import PearlOmegaEngine from "./PearlOmegaEngine";
import EIEControlCenter from "./EIEControlCenter";
import { FoundryPerformanceCenter } from "./FoundryPerformanceCenter";
import OmegaIntelligenceIndex from "./OmegaIntelligenceIndex";
import AutonomousDiscoveryLab from "./AutonomousDiscoveryLab";
import OmegaTrustLayer from "./OmegaTrustLayer";
import OmegaDecisionLedger from "./OmegaDecisionLedger";
import OmegaExecutionEngine from "./OmegaExecutionEngine";
import OmegaProofViewer from "./OmegaProofViewer";
import ValueAttributionEngine from "./ValueAttributionEngine";
import RealityCalibrationEngine from "./RealityCalibrationEngine";
import EnterpriseTwinRegistry from "./EnterpriseTwinRegistry";
import { generateProof } from "../lib/proofEngine";
import { mockProofs } from "../data/mockProofs";
import { Cpu, Zap, Activity, ShieldCheck, Database, GitBranch } from "lucide-react";

export default function SovereignIntelligencePlatform({ telemetry }: { telemetry?: any }) {
  const exampleProof = generateProof("DEC-8821", "Manufacturing Efficiency", "$50M", "Labor costs");
  return (
    <div className="flex flex-col gap-6 p-6 h-full overflow-y-auto bg-zinc-950 font-sans">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <h1 className="text-2xl font-black uppercase tracking-[0.2em] text-white flex items-center gap-3">
          <Cpu className="text-emerald-400" /> NEXUS-OMEGA Ω • SOVEREIGN INTELLIGENCE PLATFORM
        </h1>
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">Omega Core Governor: Operational</span>
        </div>
      </div>

      {/* SOVEREIGN ARCHITECTURAL HIERARCHY */}
      <CommandCenterV6 />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { name: "Cognitive Fabric™", icon: Cpu, color: "text-indigo-400" },
          { name: "Reality Engine™", icon: Activity, color: "text-[#00f0ff]" },
          { name: "Value Proof Engine™", icon: Zap, color: "text-emerald-400" },
          { name: "Autonomous Execution™", icon: ShieldCheck, color: "text-amber-400" },
        ].map((module) => (
          <div key={module.name} className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center gap-3">
            <module.icon className={`${module.color}`} size={20} />
            <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">{module.name}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
            <FoundryPerformanceCenter />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <EnterpriseTwinRegistry />
                <ValueAttributionEngine />
                <RealityCalibrationEngine />
                <OmegaProofViewer proof={exampleProof} />
            </div>
        </div>
        <div className="flex flex-col gap-6">
            <OmegaIntelligenceIndex />
            <AutonomousDiscoveryLab />
            <OmegaTrustLayer />
            <OmegaDecisionLedger initialProofs={mockProofs} />
            <OmegaExecutionEngine />
            <PearlOmegaEngine systemHealth={(telemetry?.telemetry?.stability || 1.0) * 100} />
            <EIEControlCenter />
        </div>
      </div>
    </div>
  );
}
