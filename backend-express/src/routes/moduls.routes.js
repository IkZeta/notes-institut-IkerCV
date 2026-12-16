import { Router } from 'express';
import * as modulsController from '../controllers/moduls.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { asyncHandler } from '../utils/async-handler.js';

const router = Router();

router.get('/', authenticate, asyncHandler(modulsController.getModuls));

export default router;
