export class ConnectionManager {
  constructor() {
    this.clients = new Map();
  }

  add(ws) {
    const id = `client-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const meta = { id, ws, subscribedTopics: new Set(), connectedAt: new Date() };
    this.clients.set(id, meta);
    this._send(ws, { type: 'connected', data: { clientId: id } });
    return id;
  }

  remove(id) {
    this.clients.delete(id);
  }

  getSubscribers(topic) {
    const subscribers = [];
    for (const meta of this.clients.values()) {
      if (meta.subscribedTopics.has(topic)) {
        subscribers.push(meta.ws);
      }
    }
    return subscribers;
  }

  broadcast(topic, data) {
    const message = JSON.stringify({ type: topic, data, timestamp: new Date().toISOString() });
    for (const meta of this.clients.values()) {
      if (meta.ws.readyState === 1) {
        meta.ws.send(message);
      }
    }
  }

  subscribe(clientId, topic) {
    const meta = this.clients.get(clientId);
    if (meta) {
      meta.subscribedTopics.add(topic);
    }
  }

  unsubscribe(clientId, topic) {
    const meta = this.clients.get(clientId);
    if (meta) {
      meta.subscribedTopics.delete(topic);
    }
  }

  _send(ws, data) {
    if (ws.readyState === 1) {
      ws.send(JSON.stringify(data));
    }
  }

  getClientCount() {
    return this.clients.size;
  }

  cleanup() {
    for (const [id, meta] of this.clients) {
      if (meta.ws.readyState !== 1) {
        this.clients.delete(id);
      }
    }
  }
}
