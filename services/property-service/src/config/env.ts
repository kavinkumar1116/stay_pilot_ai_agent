import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('PROPERTY_SERVICE_PORT', 4002),
  serviceName: 'property-service',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_secret_change_me'),
  databaseUrl: getEnv('PROPERTY_DATABASE_URL', process.env.DATABASE_URL || ''),
};
