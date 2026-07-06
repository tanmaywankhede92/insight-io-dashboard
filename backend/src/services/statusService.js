export class StatusService {
  getSnapshot() {
    return {
      robot: {
        name: 'ERIC-01',
        mode: 'autonomous',
        state: 'operational',
      },
      system: {
        cpu: { usage: 45, temperature: 62, cores: 4 },
        memory: { total: 8192, used: Math.round(4096 + Math.random() * 2048), unit: 'MB' },
        uptime: Math.floor(process.uptime()),
      },
      connections: {
        wifi: 'connected',
        ros: 'disconnected',
        gps: 'connected',
      },
      timestamp: new Date().toISOString(),
    };
  }
}
