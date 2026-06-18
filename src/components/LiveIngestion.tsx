import React, { useState, useEffect } from "react";
import { Globe, Radio, Share2, Database, Shield, Zap } from "lucide-react";
import { ResponsiveContainer, LineChart, Line } from "recharts";
import { motion, AnimatePresence } from "motion/react";

interface LiveIngestionProps {
  telemetry?: any;
}

const SOURCES_CONFIG = [
    { label: "Semantic Streams", key: "web", icon: Globe, base: 125.4 },
    { label: "Cognitive News", key: "news", icon: Radio, base: 42.7 },
    { label: "Social Behavioral", key: "social", icon: Share2, base: 38.1 },
    { label: "Knowledge Graphs", key: "acad", icon: Database, base: 67.3 },
    { label: "Encrypted Intel", key: "dark", icon: Shield, base: 23.9 },
    { label: "IoT Neural Mesh", key: "iot", icon: Zap, base: 15.6 },
];

export default function LiveIngestion({ telemetry }: LiveIngestionProps) {
  const [history, setHistory] = useState<Record<string, any[]>>({});
  const [values, setValues] = useState<Record<string, number>>({});

  useEffect(() => {
    const mult = telemetry?.telemetry?.cpu_load_pct ? parseFloat(telemetry.telemetry.cpu_load_pct) / 40 : 1;
    
    const newValues: Record<string, number> = {};
    const newHistory: Record<string, any[]> = { ...history };

    SOURCES_CONFIG.forEach(source => {
        const val = source.base * mult + (Math.random() * 5 - 2.5);
        newValues[source.key] = val;
        
        const currentHist = newHistory[source.key] || [];
        const nextHist = [...currentHist, { val }];
        newHistory[source.key] = nextHist.length > 20 ? nextHist.slice(1) : nextHist;
    });

    setValues(newValues);
    setHistory(newHistory);
  }, [telemetry]);

  return (
    <div className="panel-container flex flex-col h-full rounded-2xl border border-white/5 bg-[#050505]">
      <div className="panel-header bg-[#0A0A0A]/50 border-b border-white/5 py-3">
        <span className="font-mono tracking-[0.3em] font-black">LIVE DATA INGESTION</span>
        <div className="flex gap-4">
            <span className="text-[8px] opacity-40">THROUGHPUT</span>
            <span className="text-[8px] opacity-40">STATUS</span>
        </div>
      </div>
      <div className="flex-1 p-2 gap-1 grid grid-cols-2 overflow-y-auto custom-scrollbar content-start">
        {SOURCES_CONFIG.map((source) => (
            <div key={source.label} className="flex items-center gap-1.5 p-1 bg-[#0A0A0A] rounded border border-transparent hover:border-[#00f0ff]/30 transition-colors group cursor-default">
                <div className="bg-white/5 p-1 rounded group-hover:bg-[#00f0ff]/10 transition-colors">
                   <source.icon size={12} className="text-[#00f0ff] opacity-80" />
                </div>
                <div className="flex-1 min-w-0">
                    <span className="text-[8px] text-white/90 font-bold tracking-wider uppercase font-mono truncate block">{source.label}</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="text-right min-w-[35px]">
                        <motion.span 
                            key={values[source.key]}
                            initial={{ opacity: 0.5 }}
                            animate={{ opacity: 1 }}
                            className="text-[9px] font-black font-mono text-[#00f0ff]"
                        >
                            {values[source.key]?.toFixed(1) || source.base.toFixed(1)}
                        </motion.span>
                    </div>
                    <div className="w-6 h-3 opacity-70 group-hover:opacity-100 transition-opacity">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={history[source.key] || []}>
                                <Line isAnimationActive={false} type="monotone" dataKey="val" stroke="#00f0ff" strokeWidth={1} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}
