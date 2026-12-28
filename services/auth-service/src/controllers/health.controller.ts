import { Request, Response } from 'express';
import { HealthCheckResponse } from '@staypilot/shared-types';
import { env } from '../config/env.js';

export function getHealth(_req: Request, res: Response): void {
  const payload: HealthCheckResponse = {
    status: 'ok',
    service: env.serviceName,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  };
  res.status(200).json({ success: true, data: payload });
}
