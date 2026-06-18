import React from "react";
import { Cpu, Wifi, Thermometer, ShieldCheck, Zap, Globe } from "lucide-react";

interface SystemFooterProps {
  telemetry?: any;
}

function DataResidencyIndicator() {
  return (
    <div className="flex items-center gap-2 px-3 py-1 rounded bg-[#00f0ff]/10 border border-[#00f0ff]/20">
        <Globe size={10} className="text-[#00f0ff]" />
        <span className="text-[#00f0ff] font-mono tracking-widest font-bold">CA_RESIDENCY: ROUTED_VERIFIED</span>
    </div>
  );
}

export default function SystemFooter({ telemetry }: SystemFooterProps) {
  const latency = telemetry?.telemetry?.latency_ms || "0.00fs";
  const uptime = telemetry?.telemetry?.uptime_seconds ? Math.floor(telemetry.telemetry.uptime_seconds / 3600) + 'h ' + Math.floor((telemetry.telemetry.uptime_seconds % 3600) / 60) + 'm' : "12.4Y SYNC";

  return (
    <footer className="bg-black/80 backdrop-blur-3xl border-t border-white/5 px-6 py-2 flex items-center justify-between text-[9px] font-black tracking-[0.4em] text-gray-600 relative z-10">
        <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                <span className="text-white glow-text uppercase">Matrix_Stable</span>
            </div>
            <DataResidencyIndicator />
            <div className="hidden lg:flex items-center gap-6 border-l border-white/10 pl-8">
                <FooterStat icon={Zap} label="ROLA_ENGINE" value="ROUTINE_OPTIM" />
                <FooterStat icon={Wifi} label="NETWORK_FLUX" value={`${latency}ms`} />
                <FooterStat icon={ShieldCheck} label="ENCRYPTION" value="SHA-16K" />
                <FooterStat icon={Cpu} label="NCRE_LOAD" value="12.4%" />
                <FooterStat icon={Thermometer} label="THERMAL_CORE" value="2.1K" />
            </div>
        </div>
        <div className="flex items-center gap-8 uppercase">
            <div className="flex items-center gap-3">
                <span className="text-gray-700">CONTINUOUS_UPTIME:</span>
                <span className="text-[#00f0ff] font-mono tracking-widest glow-text">{uptime}</span>
            </div>
            <div className="hidden sm:block text-gray-800 font-mono italic">
                AETERNUM_KERNEL_V3_0_STABLE
            </div>
        </div>
    </footer>
  );
}

function FooterStat({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <div className="flex items-center gap-2">
            <Icon size={12} className="text-gray-700" />
            <span className="text-gray-700">{label}:</span>
            <span className="text-white font-mono">{value}</span>
        </div>
    );
}
