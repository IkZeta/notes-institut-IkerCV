import { Router } from 'express';
import { frontendUrl } from '../config/env.js';
import * as authController from '../controllers/auth.controller.js';
import { authenticateRedirect } from '../middlewares/auth.middleware.js';
import { asyncHandler } from '../utils/async-handler.js';

const router = Router();

router.get(['/login', '/auth/login'], (req, res) => {
  res.redirect(302, frontendUrl('/login.html'));
});

router.post(['/login', '/auth/login'], asyncHandler(authController.loginForm));

router.get(['/panel', '/auth/panel'], authenticateRedirect, authController.redirectByRole);
router.get(['/logout', '/auth/logout'], authController.logoutRedirect);

export default router;
