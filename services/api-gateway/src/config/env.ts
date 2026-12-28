import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('API_GATEWAY_PORT', 4000),
  serviceName: 'api-gateway',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_secret_change_me'),
  
};
