import { ForbiddenError } from '../errors/app-error.js';
import * as modulsModel from '../models/moduls.model.js';

export async function getModulsForUser(user) {
  if (user.rol === 'professor' && user.professorId) {
    return modulsModel.findByProfessor(user.professorId);
  }

  if (user.rol === 'alumne' && user.alumneId) {
    return modulsModel.findByAlumne(user.alumneId);
  }

  throw new ForbiddenError('No tens cap perfil associat a mòduls.');
}
