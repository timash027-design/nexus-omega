import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, X, MessageSquare, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import AIOrchestratorChat from './AIOrchestratorChat';

export const GlobalAIOverlay: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4 pointer-events-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20, filter: 'blur(10px)' }}
                        animate={{ 
                            opacity: 1, 
                            scale: 1, 
                            y: 0, 
                            filter: 'blur(0px)',
                            height: isMinimized ? '80px' : '600px',
                            width: '400px'
                        }}
                        exit={{ opacity: 0, scale: 0.9, y: 20, filter: 'blur(10px)' }}
                        className="bg-black/80 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.2)] overflow-hidden pointer-events-auto flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-purple-500/10 to-transparent">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                                    <Sparkles size={16} className="text-purple-400 animate-pulse" />
                                </div>
                                <div>
                                    <h3 className="text-[10px] font-black text-white uppercase tracking-widest">Nexus_Conversational_AI</h3>
                                    <div className="flex items-center gap-1">
                                        <span className="w-1 h-1 rounded-full bg-emerald-500" />
                                        <span className="text-[7px] text-emerald-400 font-black uppercase">L7_CORE_SYNCED</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button 
                                    onClick={() => setIsMinimized(!isMinimized)}
                                    className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-colors"
                                >
                                    {isMinimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
                                </button>
                                <button 
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-colors"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Chat Body */}
                        <div className={`flex-1 overflow-hidden transition-all duration-300 ${isMinimized ? 'opacity-0' : 'opacity-100'}`}>
                            {!isMinimized && <AIOrchestratorChat />}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Action Button */}
            {!isOpen && (
                <motion.button
                    layoutId="ai-button"
                    onClick={() => setIsOpen(true)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 rounded-2xl bg-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.5)] flex items-center justify-center text-black pointer-events-auto group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.4),transparent)]" />
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                    >
                        <Brain size={32} />
                    </motion.div>
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white animate-ping" />
                </motion.button>
            )}
        </div>
    );
};
