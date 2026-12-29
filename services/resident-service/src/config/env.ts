import path from 'node:path';
import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('RESIDENT_SERVICE_PORT', 4003),
  serviceName: 'resident-service',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_access_secret_min_32_characters_long'),
  databaseUrl: getEnv('RESIDENT_DATABASE_URL', process.env.DATABASE_URL || ''),
  propertyServiceUrl: getEnv('PROPERTY_SERVICE_URL', 'http://localhost:4002'),
};
