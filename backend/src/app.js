import express from 'express';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { corsMiddleware } from './config/cors.js';
import { rateLimiter } from './config/rateLimit.js';
import { requestLogger } from './middleware/requestLogger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiRouter } from './routes/index.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();

  app.use(corsMiddleware);
  app.use(rateLimiter);
  app.use(requestLogger);
  app.use(express.json());

  app.use('/api', apiRouter);

  const frontendDist = join(__dirname, '../../frontend/dist');
  app.use(express.static(frontendDist));

  app.get('*', (_req, res) => {
    res.sendFile(join(frontendDist, 'index.html'));
  });

  app.use(errorHandler);

  return app;
}
