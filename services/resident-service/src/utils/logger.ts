import { createLogger, Logger } from '@staypilot/shared-logger';
import { env } from '../config/env.js';

export const logger: Logger = createLogger(env.serviceName);
