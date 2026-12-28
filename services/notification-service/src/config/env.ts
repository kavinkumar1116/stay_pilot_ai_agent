import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('NOTIFICATION_SERVICE_PORT', 4006),
  serviceName: 'notification-service',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_secret_change_me'),
  databaseUrl: getEnv('NOTIFICATION_DATABASE_URL', process.env.DATABASE_URL || ''),
};
