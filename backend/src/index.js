import { createServer } from 'http';
import { createApp } from './app.js';
import { setupWebSocket } from './websocket/index.js';
import { config } from './config/index.js';

const app = createApp();
const server = createServer(app);

const ws = setupWebSocket(server);

server.listen(config.port, () => {
  console.log(`[Server] Insight.IO backend running on http://localhost:${config.port}`);
  console.log(`[Server] Environment: ${config.nodeEnv}`);
  console.log(`[Server] ROS enabled: ${config.ros.enabled}`);
});

function shutdown() {
  console.log('[Server] Shutting down...');
  ws.close();
  server.close(() => process.exit(0));
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
