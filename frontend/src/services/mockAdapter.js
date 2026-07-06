export function setupMockAdapter(api) {
  api.interceptors.request.use(async (config) => {
    const url = config.url || '';
    const method = (config.method || 'get').toLowerCase();

    await new Promise((r) => setTimeout(r, 100 + Math.random() * 200));

    if (url === '/api/telemetry' && method === 'get') {
      config.adapter = () =>
        Promise.resolve({
          data: generateMockTelemetry(),
          status: 200,
          statusText: 'OK',
          headers: { 'content-type': 'application/json' },
          config,
        });
    }

    if (url === '/api/alerts' && method === 'get') {
      const alerts = Array.from({ length: 8 }, (_, i) => generateMockAlert(i));
      config.adapter = () =>
        Promise.resolve({
          data: { total: alerts.length, unread: alerts.filter((a) => !a.acknowledged).length, data: alerts },
          status: 200,
          statusText: 'OK',
          headers: { 'content-type': 'application/json' },
          config,
        });
    }

    if (url === '/api/status' && method === 'get') {
      config.adapter = () =>
        Promise.resolve({
          data: {
            robot: { name: 'ERIC-01', mode: 'autonomous', state: 'operational' },
            system: { cpu: { usage: 45, temperature: 62 }, memory: { total: 8192, used: 5120 } },
            connections: { wifi: 'connected', ros: 'connected', gps: 'connected' },
          },
          status: 200,
          statusText: 'OK',
          headers: { 'content-type': 'application/json' },
          config,
        });
    }

    if (url === '/api/config' && method === 'get') {
      config.adapter = () =>
        Promise.resolve({
          data: {
            dashboard: { defaultLayout: 'standard', refreshInterval: 500 },
            theming: { supportedModes: ['light', 'dark'], defaultMode: 'dark' },
          },
          status: 200,
          statusText: 'OK',
          headers: { 'content-type': 'application/json' },
          config,
        });
    }

    return config;
  });
}

const ALERT_TEMPLATES = [
  { severity: 'info', title: 'System check passed', message: 'All subsystems nominal', source: 'system' },
  { severity: 'info', title: 'GPS lock acquired', message: '12 satellites, HDOP 0.8', source: 'gps' },
  { severity: 'warning', title: 'Battery temperature elevated', message: 'Battery cell #3 at 47°C', source: 'bms' },
  { severity: 'warning', title: 'WiFi signal weak', message: 'RSSI -72 dBm on ERIC-NET', source: 'comm' },
  { severity: 'warning', title: 'Camera occlusion detected', message: 'Front camera partially blocked', source: 'vision' },
  { severity: 'error', title: 'Motor encoder fault', message: 'Left front encoder reading out of range', source: 'drive' },
  { severity: 'error', title: 'IMU drift exceeded threshold', message: 'Yaw drift 3.2°/min', source: 'imu' },
  { severity: 'critical', title: 'Battery critical voltage', message: 'Main battery at 18.2V', source: 'bms' },
];

let mockAlertId = 0;

function generateMockAlert(index) {
  const t = ALERT_TEMPLATES[index % ALERT_TEMPLATES.length];
  return {
    id: `alert-${++mockAlertId}`,
    timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
    acknowledged: Math.random() > 0.4,
    ...t,
  };
}

function generateMockTelemetry() {
  return {
    battery: {
      level: Math.round(50 + Math.random() * 50),
      isCharging: Math.random() > 0.8,
      voltage: 24 + Math.random() * 2,
    },
    speed: {
      value: Math.round(Math.random() * 50) / 10,
      unit: 'm/s',
      direction: Math.random() > 0.5 ? 'forward' : 'idle',
    },
    temperature: {
      cpu: Math.round(35 + Math.random() * 20),
      gpu: Math.round(30 + Math.random() * 15),
      battery: Math.round(28 + Math.random() * 10),
    },
    connectivity: {
      wifi: {
        rssi: Math.round(-30 - Math.random() * 40),
        ssid: 'ERIC-NET',
      },
      cellular: null,
    },
  };
}
