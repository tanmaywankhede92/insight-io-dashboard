import { WS_URL, WS_RECONNECT_BASE_MS, WS_RECONNECT_MAX_MS, WS_RECONNECT_MAX_RETRIES } from '@config/constants';

class WebSocketService {
  constructor() {
    this.ws = null;
    this.listeners = new Map();
    this.reconnectAttempts = 0;
    this.isConnecting = false;
    this.shouldReconnect = true;
    this.onStatusChange = null;
  }

  connect(onStatusChange) {
    this.onStatusChange = onStatusChange;
    this.shouldReconnect = true;
    this._connect();
  }

  disconnect() {
    this.shouldReconnect = false;
    this.reconnectAttempts = 0;
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  subscribe(type, callback) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type).add(callback);
    return () => this.listeners.get(type)?.delete(callback);
  }

  send(data) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }

  _connect() {
    if (this.isConnecting) return;
    this.isConnecting = true;
    this._setStatus('connecting');

    try {
      this.ws = new WebSocket(WS_URL);
    } catch (err) {
      this._setStatus('disconnected');
      this.isConnecting = false;
      this._scheduleReconnect();
      return;
    }

    this.ws.onopen = () => {
      this.isConnecting = false;
      this.reconnectAttempts = 0;
      this._setStatus('connected');
    };

    this.ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        const { type, data } = message;
        if (type && this.listeners.has(type)) {
          this.listeners.get(type).forEach((cb) => cb(data));
        }
      } catch {
        /* ignore malformed messages */
      }
    };

    this.ws.onclose = () => {
      this.isConnecting = false;
      this._setStatus('disconnected');
      if (this.shouldReconnect) {
        this._scheduleReconnect();
      }
    };

    this.ws.onerror = () => {
      this.ws?.close();
    };
  }

  _scheduleReconnect() {
    if (!this.shouldReconnect) return;
    if (this.reconnectAttempts >= WS_RECONNECT_MAX_RETRIES) {
      this._setStatus('disconnected');
      return;
    }

    const delay = Math.min(
      WS_RECONNECT_BASE_MS * Math.pow(2, this.reconnectAttempts) + Math.random() * 1000,
      WS_RECONNECT_MAX_MS,
    );

    this.reconnectAttempts++;
    this._setStatus('reconnecting');

    setTimeout(() => this._connect(), delay);
  }

  _setStatus(status) {
    this.onStatusChange?.(status);
  }
}

export const wsService = new WebSocketService();
export default wsService;
