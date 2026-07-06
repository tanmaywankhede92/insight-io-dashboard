import { Router } from 'express';
import { telemetryRouter } from './telemetry.routes.js';
import { alertsRouter } from './alerts.routes.js';
import { statusRouter } from './status.routes.js';
import { pointcloudRouter } from './pointcloud.routes.js';
import { videoRouter } from './video.routes.js';
import { configRouter } from './config.routes.js';

export const apiRouter = Router();

apiRouter.use('/telemetry', telemetryRouter);
apiRouter.use('/alerts', alertsRouter);
apiRouter.use('/status', statusRouter);
apiRouter.use('/pointcloud', pointcloudRouter);
apiRouter.use('/video', videoRouter);
apiRouter.use('/config', configRouter);
