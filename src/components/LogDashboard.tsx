import React, { useState, useEffect, useRef } from 'react';

const LogDashboard: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Connect to WebSocket proxy
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws.current = new WebSocket(`${protocol}//${window.location.host}/ws/pubsub`);

    ws.current.onopen = () => {
      console.log("Connected to Log WS");
      // Subscribe to log events
      ws.current?.send(JSON.stringify({ action: 'subscribe', channel: 'logs_stream' }));
    };

    ws.current.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.channel === 'logs_stream' && msg.action === 'publish') {
        setLogs(prev => [msg.data, ...prev].slice(0, 50));
      }
    };

    return () => {
      ws.current?.close();
    };
  }, []);

  return (
    <div className="bg-[#111] p-4 rounded-lg shadow-lg border border-gray-800 h-96 overflow-hidden">
      <h3 className="text-sm font-semibold text-gray-400 mb-2 font-mono uppercase tracking-widest">Live System Logs</h3>
      <div className="overflow-y-auto h-full font-mono text-xs space-y-1">
        {logs.map((log, i) => (
          <div key={i} className={`flex gap-2 ${log.level === 'ERROR' ? 'text-red-500' : log.level === 'WARNING' ? 'text-yellow-500' : 'text-green-400'}`}>
            <span>[{new Date(log.timestamp).toLocaleTimeString()}]</span>
            <span>{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogDashboard;
