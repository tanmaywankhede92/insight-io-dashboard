import { Router } from 'express';

export const alertsRouter = Router();

alertsRouter.get('/', (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 50, 200);
  const severity = req.query.severity || 'all';

  res.json({
    total: 0,
    unread: 0,
    data: [],
    limit,
    severity,
  });
});
