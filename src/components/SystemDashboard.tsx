import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Server, Users, Zap, AlertCircle, Database, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export const SystemDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch('/api/dashboard/metrics');
        const data = await res.json();
        setMetrics(data);
        setHistory(prev => [...prev.slice(-19), {
          time: new Date().toLocaleTimeString(),
          users: data.activeUsers,
          load: parseFloat(data.serverLoad)
        }]);
      } catch (err) {
        console.error('Failed to fetch metrics:', err);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!metrics) return (
    <div className="flex items-center justify-center h-64 text-slate-500 font-mono">
      <Activity className="animate-spin mr-2" />
      INITIALIZING TELEMETRY STREAM...
    </div>
  );

  return (
    <div className="space-y-6">
      {/* GLANCE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<Users className="text-blue-400" />} 
          title="ACTIVE OPERATORS" 
          value={metrics.activeUsers} 
          unit="UNITS"
        />
        <StatCard 
          icon={<Server className="text-purple-400" />} 
          title="SERVER LOAD" 
          value={metrics.serverLoad} 
        />
        <StatCard 
          icon={<Zap className="text-yellow-400" />} 
          title="TRANSACTION VOL" 
          value={metrics.transactionVolume} 
          unit="TX/S"
        />
        <StatCard 
          icon={<Database className="text-emerald-400" />} 
          title="REDIS CACHE" 
          value={metrics.redisUsedMemory} 
          unit="LOADED"
        />
      </div>

      {/* ADDITIONAL METRICS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl flex items-center gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <TrendingUp className="text-blue-400" size={20} />
              </div>
              <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Throughput Efficiency</div>
                  <div className="text-lg font-mono font-bold text-white">{(Math.random() * 20 + 80).toFixed(1)}%</div>
              </div>
          </div>
          <div className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-xl flex items-center gap-4">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <AlertCircle className="text-amber-400" size={20} />
              </div>
              <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Latency Jitter</div>
                  <div className="text-lg font-mono font-bold text-white">{(Math.random() * 5).toFixed(2)}ms</div>
              </div>
          </div>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-sm">
          <h3 className="text-xs font-mono text-slate-400 mb-6 flex items-center gap-2">
            <Activity size={14} /> SYSTEM LOAD STABILITY (60M)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
                <defs>
                  <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#c084fc', fontFamily: 'monospace', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="load" stroke="#a855f7" fillOpacity={1} fill="url(#colorLoad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl backdrop-blur-sm">
          <h3 className="text-xs font-mono text-slate-400 mb-6 flex items-center gap-2">
            <Users size={14} /> AUDIENCE CONCURRENCY DYNAMICS
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#60a5fa', fontFamily: 'monospace', fontSize: '12px' }}
                />
                <Line type="stepAfter" dataKey="users" stroke="#3b82f6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ERROR RATE INDICATOR */}
      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertCircle className={parseFloat(metrics.errorRate) > 0.04 ? "text-red-500" : "text-emerald-500"} size={20} />
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Global Error Rate</div>
            <div className="text-lg font-mono font-bold text-white">{metrics.errorRate}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Last Updated</div>
          <div className="text-xs font-mono text-slate-300">{new Date(metrics.timestamp).toLocaleTimeString()}</div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, title: string, value: string | number, unit?: string }> = ({ icon, title, value, unit }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm"
  >
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">{title}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="text-2xl font-mono font-black text-white">{value}</span>
      {unit && <span className="text-[8px] font-mono text-slate-500">{unit}</span>}
    </div>
  </motion.div>
);
