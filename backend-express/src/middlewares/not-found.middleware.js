import { NotFoundError } from '../errors/app-error.js';

export function notFound(req, res, next) {
  next(new NotFoundError('Ruta no trobada.'));
}
