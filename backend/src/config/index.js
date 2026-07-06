import 'dotenv/config';

export const config = {
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  isDev: (process.env.NODE_ENV || 'development') === 'development',
  isProd: process.env.NODE_ENV === 'production',

  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  },

  ros: {
    enabled: process.env.ROS_ENABLED === 'true',
    bridgeUrl: process.env.ROS_BRIDGE_URL || 'ws://localhost:9090',
  },

  rateLimit: {
    windowMs: 60 * 1000,
    max: 100,
  },

  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};
