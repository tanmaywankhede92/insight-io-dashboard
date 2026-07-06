import { useRef, useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid } from '@lib/recharts';

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString('en-US', { hour12: false, minute: '2-digit', second: '2-digit' });
}

export function ChartCard({ title, data, dataKey, color, unit, formatValue, gradientId }) {
  const areaId = gradientId || `${dataKey}Gradient`;

  return (
    <div className="flex flex-col bg-gray-900/50 rounded border border-gray-800 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-800/50">
        <span className="text-xs font-medium text-gray-400">{title}</span>
      </div>
      <div className="flex-1 min-h-0 px-1 py-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
            <defs>
              <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                <stop offset="100%" stopColor={color} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="time"
              tickFormatter={formatTime}
              stroke="#475569"
              tick={{ fill: '#475569', fontSize: 9, fontFamily: '"JetBrains Mono", monospace' }}
              axisLine={false}
              tickLine={false}
              minTickGap={40}
            />
            <YAxis
              stroke="#475569"
              tick={{ fill: '#475569', fontSize: 9, fontFamily: '"JetBrains Mono", monospace' }}
              axisLine={false}
              tickLine={false}
              width={28}
              domain={['auto', 'auto']}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={1.5}
              fill={`url(#${areaId})`}
              dot={false}
              activeDot={{ r: 3, fill: color, strokeWidth: 0 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
