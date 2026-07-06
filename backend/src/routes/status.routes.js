import { Router } from 'express';

export const statusRouter = Router();

statusRouter.get('/', (_req, res) => {
  res.json({
    robot: {
      name: 'ERIC-01',
      mode: 'autonomous',
      state: 'operational',
    },
    system: {
      cpu: { usage: 45, temperature: 62, cores: 4 },
      memory: { total: 8192, used: 5120, unit: 'MB' },
      uptime: Math.floor(process.uptime()),
    },
    connections: {
      wifi: 'connected',
      ros: 'disconnected',
      gps: 'connected',
    },
    timestamp: new Date().toISOString(),
  });
});
