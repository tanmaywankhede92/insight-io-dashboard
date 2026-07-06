import { useEffect, useRef } from 'react';
import { useStore } from '@store/index';
import { TELEMETRY_REFRESH_MS, MOCK_ENABLED } from '@config/constants';

function clamp(val, min, max) {
  return Math.round(Math.min(max, Math.max(min, val)));
}

function walk(current, min, max, step) {
  const delta = (Math.random() - 0.5) * 2 * step;
  return clamp(current + delta, min, max);
}

const INITIAL = {
  batteryLevel: 85,
  batteryVoltage: 24.5,
  speed: 1.2,
  cpuTemp: 48,
  gpuTemp: 42,
  batteryTemp: 32,
  rssi: -55,
};

export function useTelemetryGenerator() {
  const updateTelemetry = useStore((s) => s.updateTelemetry);
  const appendChartData = useStore((s) => s.appendChartData);
  const state = useRef({ ...INITIAL });

  useEffect(() => {
    if (!MOCK_ENABLED) return;

    const interval = setInterval(() => {
      const s = state.current;
      s.batteryLevel = walk(s.batteryLevel, 20, 100, 1.5);
      s.batteryVoltage = walk(s.batteryVoltage, 22, 26, 0.1);
      s.speed = walk(s.speed, 0, 5, 0.3);
      s.cpuTemp = walk(s.cpuTemp, 35, 75, 1.5);
      s.gpuTemp = walk(s.gpuTemp, 30, 65, 1);
      s.batteryTemp = walk(s.batteryTemp, 28, 45, 0.5);
      s.rssi = walk(s.rssi, -75, -35, 2);

      updateTelemetry({
        battery: {
          level: s.batteryLevel,
          isCharging: s.batteryLevel < 30 ? true : Math.random() > 0.95,
          voltage: Math.round(s.batteryVoltage * 10) / 10,
        },
        speed: {
          value: Math.round(s.speed * 10) / 10,
          unit: 'm/s',
          direction: s.speed < 0.3 ? 'idle' : 'forward',
        },
        temperature: {
          cpu: s.cpuTemp,
          gpu: s.gpuTemp,
          battery: s.batteryTemp,
        },
        connectivity: {
          wifi: { rssi: s.rssi, ssid: 'ERIC-NET' },
          cellular: null,
        },
      });

      const now = Date.now();
      appendChartData('cpu', { time: now, value: clamp(20 + Math.random() * 10 + (s.cpuTemp - 35) * 0.5, 5, 95) });
      appendChartData('memory', { time: now, value: walk(50, 30, 85, 3) });
      appendChartData('signal', { time: now, value: s.rssi });
      appendChartData('battery', { time: now, value: s.batteryLevel });
      appendChartData('speed', { time: now, value: Math.round(s.speed * 10) });
    }, TELEMETRY_REFRESH_MS);

    return () => clearInterval(interval);
  }, [updateTelemetry, appendChartData]);
}
