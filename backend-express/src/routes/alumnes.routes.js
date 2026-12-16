import { Router } from 'express';
import * as alumnesController from '../controllers/alumnes.controller.js';
import { asyncHandler } from '../utils/async-handler.js';

const router = Router();

router.get('/', asyncHandler(alumnesController.getAlumnes));
router.get('/:id', asyncHandler(alumnesController.getAlumneById));
router.post('/', asyncHandler(alumnesController.createAlumne));

export default router;
