import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import WebIntelligenceBrowser from './WebIntelligenceBrowser';
import AgentMatrixView from './AgentMatrixView';
import IntelligenceMeshLayer from './IntelligenceMeshLayer';
import { useResize } from '../hooks/useResize';
import { Cpu, ShieldCheck, Zap, LayoutDashboard, Globe } from 'lucide-react';

export default function CommandCenterHub() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'browser'>('dashboard');
  const containerRef = useRef<HTMLDivElement>(null);
  
  return (
    <div className="min-h-screen w-full bg-black text-white p-4 font-sans overflow-y-auto" ref={containerRef}>
      <div className="w-full h-[calc(100vh-32px)] flex flex-col gap-4 relative">
      {/* Background Mesh */}
      <IntelligenceMeshLayer />

      {/* Header Overlay */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between border-b border-white/10 pb-4"
      >
        <h1 className="text-2xl font-black text-white flex items-center gap-3">
          <Cpu className="text-[#00f0ff]" /> OMEGA_COMMAND_HUB <span className="text-[10px] text-gray-500 font-mono italic">| 1920x1080_60HZ</span>
        </h1>
        
        <div className="flex gap-2">
           <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-widest transition-all ${activeTab === 'dashboard' ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30' : 'text-gray-500 hover:text-white'}`}
           >
            <LayoutDashboard size={12}/> Dashboard
           </button>
           <button 
            onClick={() => setActiveTab('browser')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-widest transition-all ${activeTab === 'browser' ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30' : 'text-gray-500 hover:text-white'}`}
           >
            <Globe size={12}/> Browser
           </button>
        </div>

        <div className="flex gap-2 text-[10px] font-mono text-[#00f0ff]">
            <span className="flex items-center gap-1 bg-[#00f0ff]/10 px-2 py-1 rounded"><ShieldCheck size={12}/> SECURE_SANDBOX_ACTIVE</span>
            <span className="flex items-center gap-1 bg-[#00f0ff]/10 px-2 py-1 rounded"><Zap size={12}/> [INTELLIGENCE_MESH_OPTIM]</span>
        </div>
      </motion.div>

      {/* Main Content Area */}
      {activeTab === 'dashboard' ? (
        <motion.div 
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 bg-black/60 border border-white/10 rounded-2xl p-4 shadow-2xl backdrop-blur-md overflow-auto resize relative"
        >
            <AgentMatrixView />
        </motion.div>
      ) : (
        <motion.div 
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 bg-black/60 border border-white/10 rounded-2xl p-0.5 shadow-2xl backdrop-blur-md overflow-auto resize relative"
        >
            <WebIntelligenceBrowser />
        </motion.div>
      )}
      </div>
    </div>
  );
}
