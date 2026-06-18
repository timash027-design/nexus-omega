import React from 'react';
import { historicalMetrics } from '../core/v6/intelligenceIndex';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function OmegaIntelligenceIndex() {
  return (
    <div className="p-6 bg-zinc-950 text-white rounded-xl border border-zinc-900 space-y-6">
      <h2 className="text-xl font-bold uppercase tracking-tight">OMEGA INTELLIGENCE INDEX™</h2>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={historicalMetrics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="version" stroke="#71717a" />
            <YAxis stroke="#71717a" />
            <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a' }} />
            <Legend />
            <Line type="monotone" dataKey="reasoning" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="simulation" stroke="#a855f7" strokeWidth={2} />
            <Line type="monotone" dataKey="accuracy" stroke="#22c55e" strokeWidth={2} />
            <Line type="monotone" dataKey="economicDiscovery" stroke="#eab308" strokeWidth={2} />
            <Line type="monotone" dataKey="trustScore" stroke="#f43f5e" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
