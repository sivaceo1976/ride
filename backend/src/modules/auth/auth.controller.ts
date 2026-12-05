import { Response } from 'express';
import { AuthenticatedRequest } from './auth.middleware.js';
import {
  AuthConflictError,
  AuthService,
  AuthUnauthorizedError,
  AuthValidationError,
} from './auth.service.js';
import { LoginSchema, OtpRequestSchema, OtpVerifySchema, RegisterSchema } from './auth.types.js';

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register = async (req: AuthenticatedRequest, res: Response) => {
    try {
      if (req.body?.role === 'ADMIN') {
        return res.status(403).json({ error: 'Public registration cannot create ADMIN accounts' });
      }

      const parsed = RegisterSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Validation failed',
          details: parsed.error.format(),
        });
      }

      const result = await this.authService.register(parsed.data);
      return res.status(201).json(result);
    } catch (err: any) {
      if (err instanceof AuthConflictError) {
        return res.status(409).json({ error: err.message });
      }
      if (err instanceof AuthValidationError) {
        return res.status(400).json({ error: err.message });
      }
      return res.status(500).json({ error: err.message || 'Registration failed' });
    }
  };

  login = async (req: AuthenticatedRequest, res: Response) => {
    try {
      const parsed = LoginSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Validation failed',
          details: parsed.error.format(),
        });
      }

      const result = await this.authService.login(parsed.data);
      return res.status(200).json(result);
    } catch (err: any) {
      if (err instanceof AuthUnauthorizedError) {
        return res.status(401).json({ error: err.message });
      }
      return res.status(500).json({ error: err.message || 'Login failed' });
    }
  };

  requestOtp = async (req: AuthenticatedRequest, res: Response) => {
    try {
      const parsed = OtpRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Validation failed',
          details: parsed.error.format(),
        });
      }

      const result = await this.authService.requestOtp(parsed.data);
      return res.status(200).json(result);
    } catch (err: any) {
      if (err instanceof AuthValidationError) {
        return res.status(400).json({ error: err.message });
      }
      return res.status(500).json({ error: err.message || 'Failed to send OTP' });
    }
  };

  verifyOtp = async (req: AuthenticatedRequest, res: Response) => {
    try {
      const parsed = OtpVerifySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Validation failed',
          details: parsed.error.format(),
        });
      }

      const result = await this.authService.verifyOtp(parsed.data);
      return res.status(200).json(result);
    } catch (err: any) {
      if (err instanceof AuthUnauthorizedError) {
        return res.status(401).json({ error: err.message });
      }
      if (err instanceof AuthValidationError) {
        return res.status(400).json({ error: err.message });
      }
      return res.status(500).json({ error: err.message || 'OTP verification failed' });
    }
  };

  me = async (req: AuthenticatedRequest, res: Response) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }
      const user = await this.authService.getUserById(req.user.sub);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(200).json({ user });
    } catch (err: any) {
      return res.status(500).json({ error: err.message || 'Failed to fetch user profile' });
    }
  };
}
