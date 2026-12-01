import { Router } from 'express';
import { AuthController } from './auth.controller.js';
import { authenticateJwt } from './auth.middleware.js';
import { AuthService } from './auth.service.js';

export function createAuthRouter(authService: AuthService): Router {
  const router = Router();
  const controller = new AuthController(authService);

  router.post('/register', controller.register);
  router.post('/login', controller.login);
  router.get('/me', authenticateJwt(authService), controller.me);

  return router;
}
