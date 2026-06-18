import React from "react";
import { 
  Droplets, 
  ShoppingBag, 
  Zap, 
  Truck, 
  HeartPulse, 
  Landmark, 
  Building2, 
  Server, 
  ShieldCheck, 
  Factory,
  RefreshCw
} from "lucide-react";
import { motion } from "motion/react";
import { api } from "../lib/api";

interface SubsystemsGridProps {
  telemetry?: any;
  filter?: 'ALL' | 'CRITICAL_ONLY' | 'LOW_EFFICIENCY';
}

const SECTOR_ICONS: Record<string, any> = {
  "WATER": Droplets,
  "FOOD": ShoppingBag,
  "ENERGY": Zap,
  "TRANSPORT": Truck,
  "HEALTH": HeartPulse,
  "FINANCE": Landmark,
  "GOVERNMENT": Building2,
  "IT_COMM": Server,
  "SECURITY": ShieldCheck,
  "MANUFACTURING": Factory
};

export default function SubsystemsGrid({ telemetry, filter = 'ALL' }: SubsystemsGridProps) {
  const infraData = telemetry?.telemetry?.infrastructure || {};
  
  const handleStabilize = async (sector: string) => {
    try {
      await api.stabilizeInfrastructure(sector);
    } catch (e) {
      console.error("Stabilization failed", e);
    }
  };

  const sectors = Object.keys(SECTOR_ICONS).map(id => ({
    id,
    ...infraData[id],
    Icon: SECTOR_ICONS[id]
  })).filter(sector => {
    const load = (sector.load || 0.5) * 100;
    const efficiency = (sector.efficiency || 0.99) * 100;
    if (filter === 'CRITICAL_ONLY') return load > 80;
    if (filter === 'LOW_EFFICIENCY') return efficiency < 99.5;
    return true;
  });

  return (
    <div className="flex flex-col gap-2.5 py-1 custom-scrollbar overflow-y-auto max-h-[600px] pr-1">
      {sectors.map((sector, idx) => {
        const load = (sector.load || 0.5) * 100;
        const efficiency = (sector.efficiency || 0.99) * 100;
        const Icon = sector.Icon;
        
        return (
          <motion.div 
              key={sector.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group"
          >
              <div className="p-3 bg-black/40 border border-white/5 rounded-xl transition-all hover:border-white/20 hover:bg-black/60 relative overflow-hidden">
                  {/* Progress Glow Background */}
                  <div className="absolute top-0 left-0 h-[1px] bg-white/20 animate-pulse" style={{ width: `${efficiency}%`, backgroundColor: load > 85 ? '#ef4444' : '#00f0ff' }} />
                  
                  <div className="flex justify-between items-start relative z-10">
                      <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-white/5 border border-white/5 ${load > 85 ? 'text-red-500 animate-pulse' : 'text-gray-400 group-hover:text-[#00f0ff]'}`}>
                              <Icon size={14} />
                          </div>
                          <div className="flex flex-col">
                              <span className="text-[11px] font-black tracking-widest text-white uppercase leading-none mb-1">{sector.id}</span>
                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-mono uppercase tracking-[0.1em] ${sector.status === 'OPTIMAL' ? 'text-emerald-500' : 'text-amber-500'}`}>
                                  {sector.status || 'SYNCING...'}
                                </span>
                                {load > 80 && (
                                  <button 
                                    onClick={() => handleStabilize(sector.id)}
                                    className="p-1 rounded bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] transition-all"
                                  >
                                    <RefreshCw size={10} className="animate-spin-slow" />
                                  </button>
                                )}
                              </div>
                          </div>
                      </div>
                      <div className="text-right">
                          <div className="text-[13px] font-mono font-black text-white glow-text tracking-tighter leading-none mb-1">
                              {efficiency.toFixed(2)}%
                          </div>
                          <div className="text-[9.5px] font-black text-gray-500 uppercase tracking-wider">Efficiency_Vector</div>
                      </div>
                  </div>

                  <div className="mt-3 space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest px-0.5 font-mono">
                      <span>Neural_Load</span>
                      <span className={load > 85 ? 'text-red-500 font-extrabold' : 'text-gray-400'}>{load.toFixed(1)}%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden p-[1px]">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${load}%` }}
                          className={`h-full rounded-full transition-all duration-1000 ${load > 85 ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]'}`}
                        />
                    </div>
                  </div>
              </div>
          </motion.div>
        );
      })}
    </div>
  );
}

