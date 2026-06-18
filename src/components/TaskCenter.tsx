import React, { useState, useEffect } from 'react';
import { Play, CheckCircle, Clock, XCircle, Loader2, Mail, FileText, Database, Calculator } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const TaskCenter: React.FC = () => {
  const [taskStatus, setTaskStatus] = useState<any>(null);
  const [isDispatching, setIsDispatching] = useState(false);
  const [lastMessage, setLastMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch('/api/tasks/status');
        const data = await res.json();
        setTaskStatus(data);
      } catch (err) {
        console.error('Failed to fetch task status:', err);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const dispatchTask = async (type: string, data: any) => {
    setIsDispatching(true);
    setLastMessage(`INITIATING ${type}...`);
    try {
      const res = await fetch('/api/tasks/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, data })
      });
      const result = await res.json();
      if (result.success) {
        setLastMessage(`SUCCESS: Job ${result.jobId} enqueued for processing.`);
      }
    } catch (err) {
      setLastMessage('ERROR: Task dispatch failed.');
    } finally {
      setIsDispatching(false);
      setTimeout(() => setLastMessage(null), 5000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* DISPATCH PANEL */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Play size={14} className="text-blue-400" /> Task Orchestrator
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TaskButton 
              icon={<Mail />} 
              label="SEND_EMAIL" 
              desc="Simulate email dispatch" 
              onClick={() => dispatchTask('SEND_EMAIL', { to: 'operator@nexus.core' })}
              disabled={isDispatching}
            />
            <TaskButton 
              icon={<Database />} 
              label="PROCESS_IMPORT" 
              desc="Process data import pipeline" 
              onClick={() => dispatchTask('PROCESS_DATA_IMPORT', { fileName: 'logs_v4_export.csv' })}
              disabled={isDispatching}
            />
            <TaskButton 
              icon={<FileText />} 
              label="GENERATE_REPORT" 
              desc="Compile system audit report" 
              onClick={() => dispatchTask('GENERATE_REPORT', { user: 'ROOT' })}
              disabled={isDispatching}
            />
            <TaskButton 
              icon={<Calculator />} 
              label="COMPLEX_CALC" 
              desc="Execute async simulation" 
              onClick={() => dispatchTask('COMPLEX_CALCULATION', { iterations: 1000000 })}
              disabled={isDispatching}
            />
          </div>

          <AnimatePresence>
            {lastMessage && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-blue-500/10 border border-blue-500/30 p-2 rounded text-[10px] font-mono text-blue-400 whitespace-pre-wrap"
              >
                {lastMessage}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* METRICS PANEL */}
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl space-y-6 h-fit">
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Loader2 size={14} className="animate-spin text-purple-400" /> Queue Monitor
          </h3>
          
          {taskStatus ? (
            <div className="space-y-4">
              <QueueStat label="TOTAL JOBS" value={taskStatus.total} icon={<Clock size={14} className="text-slate-400" />} />
              <QueueStat label="COMPLETED" value={taskStatus.completed} icon={<CheckCircle size={14} className="text-emerald-400" />} />
              <QueueStat label="ACTIVE" value={taskStatus.active} icon={<Loader2 size={14} className="text-blue-400 animate-spin" />} />
              <QueueStat label="FAILED" value={taskStatus.failed} icon={<XCircle size={14} className="text-red-400" />} />
              <QueueStat label="WAITING" value={taskStatus.waiting} icon={<Clock size={14} className="text-slate-500" />} />
              
              <div className="pt-4 border-t border-slate-800">
                  <div className="text-[9px] font-mono text-slate-500 mb-2 uppercase tracking-widest">Worker Node Health</div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[92%]" />
                  </div>
                  <div className="flex justify-between mt-1">
                      <span className="text-[8px] font-mono text-emerald-500">OPTIMAL</span>
                      <span className="text-[8px] font-mono text-slate-500">92% EFFICIENCY</span>
                  </div>
              </div>
            </div>
          ) : (
            <div className="text-center font-mono text-[10px] text-slate-500 py-4 animate-pulse">
              SYNCING WITH REDIS WORKER...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TaskButton: React.FC<{ icon: React.ReactNode, label: string, desc: string, onClick: () => void, disabled: boolean }> = ({ icon, label, desc, onClick, disabled }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className="group relative flex items-start gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
  >
    <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-blue-500/10 text-slate-400 group-hover:text-blue-400 transition-colors">
      {icon}
    </div>
    <div>
      <div className="text-[10px] font-mono font-bold text-white tracking-widest">{label}</div>
      <div className="text-[9px] font-mono text-slate-500 mt-1">{desc}</div>
    </div>
  </button>
);

const QueueStat: React.FC<{ label: string, value: number, icon: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="flex items-center justify-between border-b border-slate-800/50 pb-2">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-[10px] font-mono text-slate-400">{label}</span>
    </div>
    <span className="text-sm font-mono font-bold text-white">{value}</span>
  </div>
);
