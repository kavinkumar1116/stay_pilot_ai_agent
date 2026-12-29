import path from 'node:path';
import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('AUTH_SERVICE_PORT', 4001),
  serviceName: 'auth-service',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_access_secret_min_32_characters_long'),
  jwtRefreshSecret: getEnv('JWT_REFRESH_SECRET', 'dev_refresh_secret_min_32_characters_long'),
  jwtAccessExpiresIn: getEnv('JWT_ACCESS_EXPIRES_IN', '15m'),
  jwtRefreshExpiresIn: getEnv('JWT_REFRESH_EXPIRES_IN', '7d'),
  databaseUrl: getEnv('AUTH_DATABASE_URL', process.env.DATABASE_URL || ''),
  corsOrigin: getEnv('CORS_ORIGIN', 'http://localhost:3000'),
};
