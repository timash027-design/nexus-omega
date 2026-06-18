import React, { useState, useEffect } from "react";
import { AlertTriangle, CheckCircle, Info, Activity } from "lucide-react";
import { api } from "../lib/api";

export default function LiveSystemLogs() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await api.getLogs();
        if (Array.isArray(data)) {
          setLogs([...data].reverse());
        } else {
          console.warn("Logs data is not an array:", data);
        }
      } catch (err) {
        console.error("Log fetch failure:", err);
      }
    };
    fetchLogs();
    const interval = setInterval(fetchLogs, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel-container flex flex-col h-full rounded-2xl border border-white/5 bg-[#050505]">
      <div className="panel-header bg-[#0A0A0A]/50 border-b border-white/5 py-3">
         <span className="font-mono tracking-[0.3em] font-black">SYSTEM LOGS - LIVE</span>
      </div>
      <div className="flex-1 p-3 font-mono text-[9px] space-y-2 overflow-y-auto custom-scrollbar">
        {logs.length === 0 && <div className="opacity-20 italic">No logs detected...</div>}
        {logs.map((log, i) => (
            <div key={i} className="flex items-center gap-3 border-l-2 border-white/5 bg-[#0A0A0A] px-3 py-2 last:mb-0 hover:border-[#00f0ff] hover:bg-white/5 transition-colors cursor-pointer group">
                <span className="text-gray-500 font-bold shrink-0">{new Date(log.timestamp).toLocaleTimeString([], { hour12: false })}</span>
                <span className="flex-1 text-white/90 truncate group-hover:text-[#00f0ff]">{log.message}</span>
                <div className={`px-2 py-1 rounded text-[8px] font-bold tracking-widest ${log.level === 'SUCCESS' ? 'text-emerald-400 bg-emerald-400/5' : log.level === 'ERROR' ? 'text-red-400 bg-red-400/5' : 'text-[#00f0ff] bg-[#00f0ff]/5'}`}>
                    {log.level}
                </div>
            </div>
        ))}
      </div>
      <div className="border-t border-white/5 p-2 text-center bg-[#0A0A0A]">
            <button className="text-[9px] uppercase font-black tracking-[0.2em] text-[#00f0ff]/60 hover:text-[#00f0ff] transition-colors cursor-pointer">VIEW FULL LOGS</button>
      </div>
    </div>
  );
}
