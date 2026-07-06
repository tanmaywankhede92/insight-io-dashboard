export class TelemetryEmitter {
  constructor(connectionManager, telemetryService) {
    this.connectionManager = connectionManager;
    this.telemetryService = telemetryService;
    this.interval = null;
  }

  start(intervalMs = 500) {
    this.telemetryService.onData((data) => {
      this.connectionManager.broadcast('telemetry', data);
    });
    this.telemetryService.start(intervalMs);
  }

  stop() {
    this.telemetryService.stop();
  }
}
