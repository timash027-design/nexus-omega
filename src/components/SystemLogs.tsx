import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function SystemLogs() {
  const [logs, setLogs] = useState<any[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("/api/system/logs");
        const data = await res.json();
        setLogs(data);
      } catch (e) {}
    };
    fetchLogs();
    const inv = setInterval(fetchLogs, 2000);
    return () => clearInterval(inv);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="h-full flex flex-col font-mono text-[9px] bg-black/40 border border-[#111] rounded-sm overflow-hidden">
      <div className="bg-[#0A0A0A] px-3 py-1.5 border-b border-[#111] flex justify-between items-center">
        <span className="text-[#444] uppercase tracking-widest font-bold font-mono">Process.Logs // Stream</span>
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
          <div className="w-1 h-1 bg-green-500/40 rounded-full" />
        </div>
      </div>
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar scroll-smooth"
      >
        <AnimatePresence>
          {logs.map((log, i) => (
            <motion.div 
              key={log.timestamp + i}
              initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}
              className="flex gap-3 border-l border-[#111] pl-2 hover:bg-white/5 transition-colors group py-0.5"
            >
              <span className="text-[#222] group-hover:text-[#444]">{new Date(log.timestamp).toLocaleTimeString([], { hour12: false })}</span>
              <span className={`uppercase font-bold ${log.level === 'SUCCESS' ? 'text-green-500' : 'text-blue-500/60'}`}>[{log.level}]</span>
              <span className="text-[#666] group-hover:text-[#AAA] truncate">{log.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        {logs.length === 0 && <div className="text-[#111] uppercase tracking-[0.3em] py-10 text-center">Awaiting data stream...</div>}
      </div>
    </div>
  );
}
