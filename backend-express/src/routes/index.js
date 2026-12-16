import { Router } from 'express';
import { getHome } from '../controllers/home.controller.js';
import alumnesRoutes from './alumnes.routes.js';
import authRoutes from './auth.routes.js';
import cursosRoutes from './cursos.routes.js';
import modulsRoutes from './moduls.routes.js';
import notesRoutes from './notes.routes.js';
import webRoutes from './web.routes.js';

const router = Router();

router.get('/', getHome);
router.use(webRoutes);
router.use('/alumnes', alumnesRoutes);
router.use('/cursos', cursosRoutes);
router.use('/api/auth', authRoutes);
router.use('/api/moduls', modulsRoutes);
router.use('/api/notes', notesRoutes);

export default router;
