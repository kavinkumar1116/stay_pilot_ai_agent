import pino, { Logger } from 'pino';

export type { Logger };

export function createLogger(serviceName: string, level = process.env.LOG_LEVEL || 'info'): Logger {
  return pino({
    name: serviceName,
    level,
    base: {
      service: serviceName,
      env: process.env.NODE_ENV || 'development',
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  });
}
