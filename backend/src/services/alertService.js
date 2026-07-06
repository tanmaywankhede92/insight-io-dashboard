const SEVERITIES = ['info', 'info', 'warning', 'warning', 'error', 'critical'];
const MESSAGES = {
  info: ['System check passed', 'Battery temperature normal', 'GPS signal acquired', 'Network latency nominal'],
  warning: ['Battery below 30%', 'CPU temperature rising', 'WiFi signal weak', 'GPS accuracy degraded'],
  error: ['Motor controller fault', 'Camera stream lost', 'LiDAR timeout', 'IMU calibration error'],
  critical: ['Emergency stop activated', 'Battery critically low', 'System overheating — shutdown imminent', 'Safety system fault'],
};

let counter = 0;

export class AlertService {
  constructor() {
    this.listeners = new Set();
    this.interval = null;
  }

  start(intervalMs = 8000) {
    this.interval = setInterval(() => {
      if (Math.random() > 0.4) return;
      const alert = this._generateMock();
      this.listeners.forEach((cb) => cb(alert));
    }, intervalMs);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  onAlert(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  _generateMock() {
    const severity = SEVERITIES[Math.floor(Math.random() * SEVERITIES.length)];
    const messages = MESSAGES[severity];
    const message = messages[Math.floor(Math.random() * messages.length)];

    return {
      id: `alert-${++counter}`,
      severity,
      title: message.split(' — ')[0],
      message,
      timestamp: new Date().toISOString(),
      acknowledged: false,
      source: '/system/monitor',
    };
  }
}
