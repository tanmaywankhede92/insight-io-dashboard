export class TelemetryService {
  constructor() {
    this.listeners = new Set();
    this.interval = null;
  }

  start(intervalMs = 500) {
    this.interval = setInterval(() => {
      const data = this._generateMock();
      this.listeners.forEach((cb) => cb(data));
    }, intervalMs);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  onData(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  _generateMock() {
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
      timestamp: new Date().toISOString(),
    };
  }

  getSnapshot() {
    return this._generateMock();
  }
}
