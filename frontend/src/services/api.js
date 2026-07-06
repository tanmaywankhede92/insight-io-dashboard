import axios from 'axios';
import { API_BASE_URL, MOCK_ENABLED } from '@config/constants';
import { setupMockAdapter } from './mockAdapter';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      if (status >= 500) {
        console.error('[API] Server error:', status, data);
      }
    } else if (error.request) {
      console.warn('[API] Network error — no response received');
    }
    return Promise.reject(error);
  },
);

if (MOCK_ENABLED) {
  setupMockAdapter(api);
}

export { api };
export default api;
