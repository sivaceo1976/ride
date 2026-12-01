import { NextFunction, Request, Response } from 'express';
import { AuthService, AuthUnauthorizedError } from './auth.service.js';
import { AuthRole, JwtPayload } from './auth.types.js';

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  const token = header.slice('Bearer '.length).trim();
  return token || null;
}

export function authenticateJwt(authService: AuthService) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    try {
      req.user = authService.verifyToken(token);
      return next();
    } catch (err: any) {
      if (err instanceof AuthUnauthorizedError) {
        return res.status(401).json({ error: err.message });
      }
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
  };
}

export function optionalJwt(authService: AuthService) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    const token = extractBearerToken(req);
    if (token) {
      try {
        req.user = authService.verifyToken(token);
      } catch {
        // Ignore invalid optional token
      }
    }
    return next();
  };
}

export function requireRole(...allowedRoles: AuthRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Forbidden: requires role ${allowedRoles.join(' or ')}`,
      });
    }
    return next();
  };
}
