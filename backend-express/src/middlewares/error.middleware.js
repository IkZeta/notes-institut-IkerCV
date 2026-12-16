import { AppError } from '../errors/app-error.js';
import { errorView } from '../views/error.view.js';

export function errorHandler(error, req, res, next) {
  const statusCode = error instanceof AppError ? error.statusCode : error.status ?? 500;
  const missatge = error instanceof AppError
    ? error.message
    : statusCode === 400
      ? 'El cos de la petició no és un JSON vàlid.'
      : 'Error intern del servidor.';

  if (statusCode >= 500) {
    console.error(error);
  }

  res.status(statusCode).json(errorView(missatge));
}
