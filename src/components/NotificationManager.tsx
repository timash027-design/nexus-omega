import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, ShieldCheck, Cpu, Bell, Activity } from "lucide-react";

interface Notification {
    id: string;
    title: string;
    message: string;
    type: string;
    timestamp: string;
}

export default function NotificationManager({ notifications }: { notifications: Notification[] }) {
    const [visibleNotifications, setVisibleNotifications] = useState<Notification[]>([]);
    const processedIds = useRef<Set<string>>(new Set());

    useEffect(() => {
        if (notifications && notifications.length > 0) {
            const latest = notifications[notifications.length - 1];
            if (!processedIds.current.has(latest.id)) {
                processedIds.current.add(latest.id);
                setVisibleNotifications(prev => [...prev, latest]);
                
                // Track "processed" to avoid re-triggering on every telemetry poll
                // but we might want to show them if the server sends multiple new ones
                // For now, just the latest unique one
                
                setTimeout(() => {
                    setVisibleNotifications(prev => prev.filter(n => n.id !== latest.id));
                }, 5000);
            }
        }
    }, [notifications]);

    return (
        <div className="fixed bottom-24 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
            <AnimatePresence>
                {visibleNotifications.map((n) => (
                    <motion.div
                        key={n.id}
                        initial={{ opacity: 0, x: 100, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                        className="w-80 panel-container p-0 rounded-lg overflow-hidden border-[#00f0ff]/40 shadow-[0_0_30px_rgba(0,240,255,0.2)] pointer-events-auto"
                    >
                        <div className="bg-[#00f0ff]/10 px-4 py-2 flex items-center justify-between border-b border-[#00f0ff]/20">
                            <div className="flex items-center gap-2">
                                {n.type === 'evolution' ? (
                                    <Zap size={14} className="text-[#00f0ff] animate-pulse" />
                                ) : (
                                    <Bell size={14} className="text-yellow-400" />
                                )}
                                <span className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase">{n.title}</span>
                            </div>
                            <span className="text-[8px] text-gray-500 font-mono">JUST_NOW</span>
                        </div>
                        <div className="p-4 bg-[#0a1532]/90 backdrop-blur-xl">
                            <p className="text-xs text-white/90 font-bold leading-tight mb-2 uppercase tracking-wide">
                                {n.message}
                            </p>
                            <div className="flex items-center gap-4 mt-3">
                                <div className="flex-1 h-0.5 bg-white/5 rounded-full overflow-hidden">
                                     <motion.div 
                                        initial={{ width: "100%" }}
                                        animate={{ width: "0%" }}
                                        transition={{ duration: 5, ease: "linear" }}
                                        className="h-full bg-[#00f0ff]"
                                     />
                                </div>
                                <ShieldCheck size={14} className="text-emerald-400" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
