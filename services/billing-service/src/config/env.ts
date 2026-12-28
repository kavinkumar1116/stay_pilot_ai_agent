import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('BILLING_SERVICE_PORT', 4004),
  serviceName: 'billing-service',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_secret_change_me'),
  databaseUrl: getEnv('BILLING_DATABASE_URL', process.env.DATABASE_URL || ''),
};
