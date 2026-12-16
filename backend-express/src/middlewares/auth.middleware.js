import { frontendUrl } from '../config/env.js';
import { ForbiddenError, UnauthorizedError } from '../errors/app-error.js';
import { verifyToken } from '../utils/jwt.js';

export const TOKEN_COOKIE = 'token';

function parseCookies(header = '') {
  return Object.fromEntries(
    header
      .split(';')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const separator = part.indexOf('=');
        const key = part.slice(0, separator);
        const value = part.slice(separator + 1);
        return [key, decodeURIComponent(value)];
      })
  );
}

function getToken(req) {
  const authorization = req.get('authorization');

  if (authorization?.startsWith('Bearer ')) {
    return authorization.slice(7).trim();
  }

  return parseCookies(req.headers.cookie)[TOKEN_COOKIE] ?? null;
}

function loadUser(req) {
  const token = getToken(req);

  if (!token) {
    throw new UnauthorizedError('No s’ha proporcionat cap token.');
  }

  req.user = verifyToken(token);
}

export function authenticate(req, res, next) {
  try {
    loadUser(req);
    next();
  } catch (error) {
    next(error);
  }
}

export function authenticateRedirect(req, res, next) {
  try {
    loadUser(req);
    next();
  } catch {
    res.redirect(302, frontendUrl('/login.html'));
  }
}

export function authorize(...rolsPermesos) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError());
    }

    if (!rolsPermesos.includes(req.user.rol)) {
      return next(new ForbiddenError(`Aquesta ruta és només per a ${rolsPermesos.join(' o ')}.`));
    }

    next();
  };
}
