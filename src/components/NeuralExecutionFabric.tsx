import React from "react";
import { Brain, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface NeuralExecutionFabricProps {
  telemetry?: any;
}

export default function NeuralExecutionFabric({ telemetry }: NeuralExecutionFabricProps) {
  const throughput = telemetry?.telemetry?.neural_throughput_tflops ? parseFloat(telemetry.telemetry.neural_throughput_tflops) : 493.84;
  const pulseSpeed = Math.max(1, 4 - (throughput / 150));

  return (
    <div className="panel-container flex flex-col h-full rounded-lg relative group">
      <div className="panel-header">
         <span>COGNITIVE EXECUTION FABRIC - NEURAL MAP</span>
      </div>
      <div className="flex-1 flex items-center justify-center p-4 overflow-hidden relative cursor-crosshair">
        {/* Animated Background Pulse */}
        <div className="absolute inset-0 bg-[#00f0ff]/5 animate-pulse" />
        
        {/* Hover overlay text */}
        <motion.div 
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-4 text-center border-2 border-[#00f0ff]/30 shadow-[0_0_50px_#00f0ff] rounded-lg"
        >
            <ShieldCheck size={40} className="text-[#00f0ff] mb-2 drop-shadow-[0_0_10px_#00f0ff]" />
            <h4 className="text-[#00f0ff] font-black text-xs tracking-widest uppercase mb-1">9 Agents Spécialisés</h4>
            <p className="text-white text-[9px] uppercase tracking-widest opacity-80">Niveau Souverain L7<br/>ROLA Engine L1-L9 SYNCHRONIZED</p>
        </motion.div>

        {/* Particles */}
         <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-0.5 h-0.5 bg-[#00f0ff] rounded-full"
                    initial={{ 
                        x: Math.random() * 400, 
                        y: Math.random() * 200,
                        opacity: 0
                    }}
                    animate={{ 
                        opacity: [0, 1, 0],
                        scale: [0.5, 1.5, 0.5],
                        x: Math.random() * 400,
                        y: Math.random() * 200
                    }}
                    transition={{ 
                        duration: pulseSpeed + Math.random() * 2, 
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}
         </div>

         {/* Central Brain Visual */}
         <div className="relative">
            <motion.div
                animate={{ 
                    scale: [1, 1.05, 1],
                    opacity: [0.8, 1, 0.8]
                }}
                transition={{ duration: pulseSpeed, repeat: Infinity }}
                className="relative z-10"
            >
                <Brain size={64} className="text-[#00f0ff] filter drop-shadow-[0_0_15px_rgba(0,240,255,0.6)]" />
            </motion.div>
            
            {/* Neural Connections Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center">
                <div 
                    className="absolute w-24 h-24 border border-[#00f0ff]/20 rounded-full" 
                    style={{ animation: `spin ${pulseSpeed * 2}s linear infinite` }} 
                />
                <div 
                    className="absolute w-32 h-32 border border-[#00f0ff]/10 rounded-full" 
                    style={{ animation: `spin ${pulseSpeed * 3}s linear reverse infinite` }} 
                />
            </div>
         </div>
         
         {/* Labels */}
         <div className="absolute bottom-2 inset-x-2 flex justify-between items-center text-[7px] md:text-[8px] font-bold text-[#00f0ff]/60 uppercase tracking-[0.1em]">
            <span>Percep</span>
            <span>Reason</span>
            <span className="hidden md:inline">Learning</span>
            <span>Exec</span>
         </div>
      </div>
    </div>
  );
}
