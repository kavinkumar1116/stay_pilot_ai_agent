import { createLogger } from '@staypilot/shared-logger';
import { env } from '../config/env.js';

export const logger = createLogger(env.serviceName);
