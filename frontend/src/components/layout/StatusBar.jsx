import { useStore } from '@store/index';
import { useState, useEffect } from 'react';

function LiveTimestamp() {
  const [ts, setTs] = useState(() => new Date().toISOString());

  useEffect(() => {
    const id = setInterval(() => setTs(new Date().toISOString()), 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="font-mono text-[10px] text-gray-500">{ts.slice(0, 19).replace('T', ' ')}Z</span>;
}

export function StatusBar() {
  const connection = useStore((s) => s.connection);
  const telemetry = useStore((s) => s.telemetry);

  const statusColor = {
    connected: 'bg-emerald-500',
    connecting: 'bg-amber-500 animate-pulse',
    reconnecting: 'bg-amber-500',
    disconnected: 'bg-red-500',
  }[connection.wsStatus] || 'bg-gray-500';

  return (
    <footer className="h-7 bg-gray-900 border-t border-gray-800 flex items-center justify-between px-4 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${statusColor}`} />
          <span className="text-[10px] text-gray-500 font-medium uppercase">{connection.wsStatus}</span>
        </div>
        {telemetry.lastUpdated && (
          <span className="text-[10px] text-gray-600">
            Updated: {new Date(telemetry.lastUpdated).toLocaleTimeString()}
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[10px] text-gray-600">Insight.IO v1.0</span>
        <LiveTimestamp />
      </div>
    </footer>
  );
}
