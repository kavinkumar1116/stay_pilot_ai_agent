import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '@staypilot/shared-auth';
import { UnauthorizedError } from '@staypilot/shared-errors';
import { env } from '../config/env.js';

export function authenticateGateway(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    throw new UnauthorizedError('Missing Bearer authorization header');
  }

  const token = authHeader.slice(7);
  const payload = verifyAccessToken(token, env.jwtAccessSecret);

  req.headers['x-tenant-id'] = payload.tenantId;
  req.headers['x-user-id'] = payload.sub;
  req.headers['x-user-role'] = payload.role;
  req.headers['x-user-email'] = payload.email;

  next();
}
