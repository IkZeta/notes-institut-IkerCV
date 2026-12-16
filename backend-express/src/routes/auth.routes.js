import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { asyncHandler } from '../utils/async-handler.js';

const router = Router();

router.post('/login', asyncHandler(authController.loginJson));
router.get('/me', authenticate, authController.me);
router.post('/logout', authController.logout);

export default router;
