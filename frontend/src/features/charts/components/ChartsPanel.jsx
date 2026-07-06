import { DashboardPanel } from '@components/layout/DashboardPanel';
import { LoadingSkeleton } from '@components/feedback/LoadingSkeleton';
import { useChartData } from '../hooks/useChartData';
import { ChartCard } from './ChartCard';

export function ChartsPanel() {
  const { chartData, latest } = useChartData();
  const hasData = chartData.cpu.length > 0;

  return (
    <DashboardPanel title="Charts">
      {!hasData ? (
        <LoadingSkeleton variant="chart" />
      ) : (
        <div className="h-full grid grid-cols-3 gap-2">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5 px-3 pt-1 pb-0.5">
              <span className="text-lg font-bold font-mono text-blue-400">
                {latest.cpu != null ? `${latest.cpu}%` : '--'}
              </span>
              <span className="text-[10px] text-gray-600 font-mono">CPU</span>
            </div>
            <div className="flex-1 min-h-0">
              <ChartCard
                title="CPU Usage"
                data={chartData.cpu}
                dataKey="value"
                color="#3b82f6"
                gradientId="cpuGradient"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5 px-3 pt-1 pb-0.5">
              <span className="text-lg font-bold font-mono text-emerald-400">
                {latest.memory != null ? `${latest.memory}%` : '--'}
              </span>
              <span className="text-[10px] text-gray-600 font-mono">MEM</span>
            </div>
            <div className="flex-1 min-h-0">
              <ChartCard
                title="Memory Usage"
                data={chartData.memory}
                dataKey="value"
                color="#10b981"
                gradientId="memoryGradient"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5 px-3 pt-1 pb-0.5">
              <span className="text-lg font-bold font-mono text-amber-400">
                {latest.signal != null ? `${latest.signal}dBm` : '--'}
              </span>
              <span className="text-[10px] text-gray-600 font-mono">SIG</span>
            </div>
            <div className="flex-1 min-h-0">
              <ChartCard
                title="Signal Strength"
                data={chartData.signal}
                dataKey="value"
                color="#f59e0b"
                gradientId="signalGradient"
              />
            </div>
          </div>
        </div>
      )}
    </DashboardPanel>
  );
}
