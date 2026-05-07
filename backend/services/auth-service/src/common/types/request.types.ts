import type { Request } from 'express';
import type { UserRole } from '@aoneall/shared-types';

export interface JwtPayload {
  sub: string;
  role: UserRole;
  cityId: string;
  sessionId: string;
  iat?: number;
  exp?: number;
}

export interface AuthenticatedRequest extends Request {
  user: JwtPayload;
}
