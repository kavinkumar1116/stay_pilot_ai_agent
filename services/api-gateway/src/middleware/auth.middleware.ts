import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '@staypilot/shared-auth';
import { UnauthorizedError } from '@staypilot/shared-errors';
import { env } from '../config/env.js';

const PUBLIC_AUTH_PATHS = new Set([
  '/register',
  '/login',
  '/refresh',
  '/logout',
  '/forgot-password',
  '/reset-password',
]);

export function authenticateGateway(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  const cookieToken = req.cookies?.accessToken as string | undefined;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : cookieToken;

  if (!token) {
    throw new UnauthorizedError('Authentication required');
  }

  const payload = verifyAccessToken(token, env.jwtAccessSecret);

  req.headers['x-tenant-id'] = payload.tenantId;
  req.headers['x-user-id'] = payload.sub;
  req.headers['x-user-role'] = payload.role;
  req.headers['x-user-email'] = payload.email;

  next();
}

export function authenticateAuthRoute(req: Request, res: Response, next: NextFunction): void {
  if (PUBLIC_AUTH_PATHS.has(req.path)) {
    next();
    return;
  }
  authenticateGateway(req, res, next);
}
