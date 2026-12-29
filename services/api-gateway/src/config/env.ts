import path from 'node:path';
import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('API_GATEWAY_PORT', 4000),
  serviceName: 'api-gateway',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_access_secret_min_32_characters_long'),
  corsOrigin: getEnv('CORS_ORIGIN', 'http://localhost:3000'),
};
