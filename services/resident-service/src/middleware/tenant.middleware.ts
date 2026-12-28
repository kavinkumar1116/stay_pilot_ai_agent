import { Request, Response, NextFunction } from 'express';
import { extractTenantContext } from '@staypilot/shared-auth';
import { TenantContext } from '@staypilot/shared-types';

declare global {
  namespace Express {
    interface Request {
      tenantContext?: TenantContext;
    }
  }
}

export function requireTenantContext(req: Request, _res: Response, next: NextFunction): void {
  req.tenantContext = extractTenantContext(req.headers);
  next();
}
