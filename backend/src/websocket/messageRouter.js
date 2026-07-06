export class MessageRouter {
  constructor(connectionManager) {
    this.connectionManager = connectionManager;
    this.handlers = new Map();
  }

  register(type, handler) {
    this.handlers.set(type, handler);
  }

  route(clientId, message) {
    const { type, ...payload } = message;
    const handler = this.handlers.get(type);
    if (handler) {
      handler(clientId, payload);
    } else {
      console.warn(`[WS] Unknown message type: ${type}`);
    }
  }
}
