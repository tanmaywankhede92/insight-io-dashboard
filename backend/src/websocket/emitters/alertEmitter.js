export class AlertEmitter {
  constructor(connectionManager, alertService) {
    this.connectionManager = connectionManager;
    this.alertService = alertService;
  }

  start(intervalMs = 8000) {
    this.alertService.onAlert((data) => {
      this.connectionManager.broadcast('alert', data);
    });
    this.alertService.start(intervalMs);
  }

  stop() {
    this.alertService.stop();
  }
}
