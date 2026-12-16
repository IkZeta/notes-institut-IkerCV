import { Router } from 'express';
import * as cursosController from '../controllers/cursos.controller.js';
import { asyncHandler } from '../utils/async-handler.js';

const router = Router();

router.get('/', asyncHandler(cursosController.getCursos));

export default router;
