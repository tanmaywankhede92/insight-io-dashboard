import { Router } from 'express';

export const configRouter = Router();

configRouter.get('/', (_req, res) => {
  res.json({
    dashboard: {
      defaultLayout: 'standard',
      refreshInterval: 500,
      alertAutoDismiss: 10000,
      maxAlertHistory: 500,
    },
    theming: {
      supportedModes: ['light', 'dark'],
      defaultMode: 'dark',
    },
  });
});
