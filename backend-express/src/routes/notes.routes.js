import { Router } from 'express';
import * as notesController from '../controllers/notes.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import { asyncHandler } from '../utils/async-handler.js';

const router = Router();

router.use(authenticate);

router.get('/me', asyncHandler(notesController.getMyNotes));
router.get('/me/alumnes', authorize('professor'), asyncHandler(notesController.getMyAlumnes));
router.get('/alumnes/:id', asyncHandler(notesController.getNotesByAlumne));
router.put(
  '/alumnes/:alumneId/moduls/:modulId',
  authorize('professor'),
  asyncHandler(notesController.putNote)
);

export default router;
