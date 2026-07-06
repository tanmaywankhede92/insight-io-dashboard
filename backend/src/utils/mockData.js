export function generateTelemetry() {
  return {
    battery: {
      level: Math.round(50 + Math.random() * 50),
      isCharging: Math.random() > 0.9,
      voltage: 24 + Math.random() * 0.5,
    },
    speed: {
      value: Math.round(Math.random() * 50) / 10,
      unit: 'm/s',
      direction: Math.random() > 0.3 ? 'forward' : 'idle',
    },
    temperature: {
      cpu: Math.round(35 + Math.random() * 15),
      gpu: Math.round(30 + Math.random() * 12),
      battery: Math.round(28 + Math.random() * 8),
    },
    connectivity: {
      wifi: { rssi: Math.round(-30 - Math.random() * 35), ssid: 'ERIC-NET' },
      cellular: null,
    },
  };
}

export function generateAlert() {
  const severities = ['info', 'info', 'warning', 'warning', 'error', 'critical'];
  const severity = severities[Math.floor(Math.random() * severities.length)];
  const messages = {
    info: ['System check passed', 'Battery temperature normal', 'GPS signal acquired'],
    warning: ['Battery below 30%', 'CPU temperature rising', 'WiFi signal weak'],
    error: ['Motor controller fault', 'Camera stream lost', 'LiDAR timeout'],
    critical: ['Emergency stop activated', 'Battery critically low', 'System overheating'],
  };
  const list = messages[severity];
  const message = list[Math.floor(Math.random() * list.length)];

  return {
    severity,
    title: message,
    message,
    timestamp: new Date().toISOString(),
    source: '/system/monitor',
  };
}
