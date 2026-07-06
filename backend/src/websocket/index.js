import { WebSocketServer } from 'ws';
import { ConnectionManager } from './connectionManager.js';
import { MessageRouter } from './messageRouter.js';
import { createTelemetryHandler } from './handlers/telemetryHandler.js';
import { createAlertHandler } from './handlers/alertHandler.js';
import { createPingHandler } from './handlers/pingHandler.js';
import { TelemetryEmitter } from './emitters/telemetryEmitter.js';
import { AlertEmitter } from './emitters/alertEmitter.js';
import { TelemetryService } from '../services/telemetryService.js';
import { AlertService } from '../services/alertService.js';

export function setupWebSocket(server) {
  const wss = new WebSocketServer({ server, path: '/ws' });
  const connectionManager = new ConnectionManager();
  const messageRouter = new MessageRouter(connectionManager);
  const telemetryService = new TelemetryService();
  const alertService = new AlertService();

  messageRouter.register('telemetry', createTelemetryHandler(connectionManager));
  messageRouter.register('alert', createAlertHandler(connectionManager));
  messageRouter.register('ping', createPingHandler(connectionManager));

  const telemetryEmitter = new TelemetryEmitter(connectionManager, telemetryService);
  const alertEmitter = new AlertEmitter(connectionManager, alertService);

  wss.on('connection', (ws) => {
    const clientId = connectionManager.add(ws);

    ws.on('message', (raw) => {
      try {
        const message = JSON.parse(raw.toString());
        messageRouter.route(clientId, message);
      } catch {
        /* ignore malformed */
      }
    });

    ws.on('close', () => {
      connectionManager.remove(clientId);
    });

    ws.on('error', () => {
      connectionManager.remove(clientId);
    });
  });

  telemetryEmitter.start(500);
  alertEmitter.start(8000);

  const interval = setInterval(() => {
    connectionManager.cleanup();
  }, 30000);

  console.log(`[WS] WebSocket server initialized`);

  return { wss, connectionManager, close: () => { clearInterval(interval); telemetryEmitter.stop(); alertEmitter.stop(); wss.close(); } };
}
