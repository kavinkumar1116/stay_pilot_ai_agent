import jwt, { SignOptions } from 'jsonwebtoken';
import { JwtPayload } from '@staypilot/shared-types';
import { UnauthorizedError } from '@staypilot/shared-errors';

export function signAccessToken(
  payload: JwtPayload,
  secret: string,
  expiresIn: string | number = '15m',
): string {
  return jwt.sign(payload, secret, { expiresIn } as SignOptions);
}

export function verifyAccessToken(token: string, secret: string): JwtPayload {
  try {
    return jwt.verify(token, secret) as JwtPayload;
  } catch {
    throw new UnauthorizedError('Invalid or expired access token');
  }
}

export function signRefreshToken(
  payload: JwtPayload,
  secret: string,
  expiresIn: string | number = '7d',
): string {
  return jwt.sign(payload, secret, { expiresIn } as SignOptions);
}

export function verifyRefreshToken(token: string, secret: string): JwtPayload {
  try {
    return jwt.verify(token, secret) as JwtPayload;
  } catch {
    throw new UnauthorizedError('Invalid or expired refresh token');
  }
}
