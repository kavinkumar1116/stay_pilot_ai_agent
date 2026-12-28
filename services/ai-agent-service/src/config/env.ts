import dotenv from 'dotenv';
import { getEnv, getEnvNumber } from '@staypilot/shared-utils';

dotenv.config();

export const env = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('AI_AGENT_SERVICE_PORT', 4007),
  serviceName: 'ai-agent-service',
  jwtAccessSecret: getEnv('JWT_ACCESS_SECRET', 'dev_secret_change_me'),
  databaseUrl: getEnv('AI_AGENT_DATABASE_URL', process.env.DATABASE_URL || ''),
};
