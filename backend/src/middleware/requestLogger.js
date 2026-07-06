export function requestLogger(req, _res, next) {
  const start = Date.now();
  const originalEnd = req.end;
  req.end = function (...args) {
    const duration = Date.now() - start;
    console.log(`[${req.method}] ${req.originalUrl} — ${duration}ms`);
    return originalEnd.apply(this, args);
  };
  next();
}
