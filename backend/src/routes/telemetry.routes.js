import { Router } from 'express';

export const telemetryRouter = Router();

telemetryRouter.get('/', (_req, res) => {
  res.json({
    battery: { level: 78, isCharging: false, voltage: 24.2 },
    speed: { value: 0.3, unit: 'm/s', direction: 'forward' },
    temperature: { cpu: 42, gpu: 38, battery: 36 },
    connectivity: { wifi: { rssi: -45, ssid: 'ERIC-NET' }, cellular: null },
    timestamp: new Date().toISOString(),
  });
});

telemetryRouter.get('/history', (req, res) => {
  const seconds = Math.min(parseInt(req.query.seconds) || 60, 3600);
  const resolution = parseInt(req.query.resolution) || 1;
  const points = Math.floor(seconds / resolution);
  const now = Date.now();

  const data = Array.from({ length: points }, (_, i) => ({
    timestamp: new Date(now - (points - i) * resolution * 1000).toISOString(),
    battery: 50 + Math.round(Math.random() * 50),
    speed: Math.round(Math.random() * 50) / 10,
    cpuTemp: 35 + Math.round(Math.random() * 20),
  }));

  res.json({ resolution, data });
});
