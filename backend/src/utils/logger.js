const LOG_LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };
const currentLevel = LOG_LEVELS[process.env.LOG_LEVEL] || LOG_LEVELS.info;

function formatMessage(level, message, meta) {
  const ts = new Date().toISOString();
  const metaStr = meta ? ` ${JSON.stringify(meta)}` : '';
  return `[${ts}] [${level.toUpperCase()}] ${message}${metaStr}`;
}

export const logger = {
  debug: (msg, meta) => { if (currentLevel <= 0) console.debug(formatMessage('debug', msg, meta)); },
  info: (msg, meta) => { if (currentLevel <= 1) console.info(formatMessage('info', msg, meta)); },
  warn: (msg, meta) => { if (currentLevel <= 2) console.warn(formatMessage('warn', msg, meta)); },
  error: (msg, meta) => { if (currentLevel <= 3) console.error(formatMessage('error', msg, meta)); },
};
