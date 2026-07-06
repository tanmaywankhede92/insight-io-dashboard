export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const WS_URL = import.meta.env.VITE_WS_URL || '/ws';

export const MOCK_ENABLED = import.meta.env.VITE_MOCK_ENABLED === 'true';

export const PANEL_IDS = {
  CAMERA: 'camera',
  MAP: 'map',
  ALERTS: 'alerts',
  CHARTS: 'charts',
};

export const TELEMETRY_REFRESH_MS = 500;

export const CHART_HISTORY_LENGTH = 60;

export const ALERT_AUTO_DISMISS_MS = {
  info: 5000,
  warning: 10000,
  error: null,
  critical: null,
};

export const MAX_ALERTS = 500;

export const WS_RECONNECT_BASE_MS = 1000;
export const WS_RECONNECT_MAX_MS = 30000;
export const WS_RECONNECT_MAX_RETRIES = 10;
