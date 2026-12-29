import path from 'node:path';
import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });
dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('BILLING_SERVICE_PORT', 4004),
  serviceName: 'billing-service',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_access_secret_min_32_characters_long'),
  databaseUrl: getEnv('BILLING_DATABASE_URL', process.env.DATABASE_URL || ''),
  propertyServiceUrl: getEnv('PROPERTY_SERVICE_URL', 'http://localhost:4002'),
  residentServiceUrl: getEnv('RESIDENT_SERVICE_URL', 'http://localhost:4003'),
};
