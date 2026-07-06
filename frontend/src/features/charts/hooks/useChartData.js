import { useStore } from '@store/index';

export function useChartData() {
  const telemetry = useStore((s) => s.telemetry);
  const chartHistory = useStore((s) => s.chartHistory);

  const chartData = {
    cpu: chartHistory.cpu.toArray(),
    memory: chartHistory.memory.toArray(),
    signal: chartHistory.signal.toArray(),
  };

  const latest = {
    cpu: chartData.cpu.length > 0 ? chartData.cpu[chartData.cpu.length - 1].value : null,
    memory: chartData.memory.length > 0 ? chartData.memory[chartData.memory.length - 1].value : null,
    signal: chartData.signal.length > 0 ? chartData.signal[chartData.signal.length - 1].value : null,
  };

  return { chartData, latest, telemetry };
}