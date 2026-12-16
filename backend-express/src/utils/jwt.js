import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { UnauthorizedError } from '../errors/app-error.js';

const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error('La variable JWT_SECRET no està definida al fitxer .env');
}

const issuer = 'escola-api';
const audience = 'escola-frontend';

export function signToken(usuari) {
  return jwt.sign(
    {
      nom: usuari.nom,
      email: usuari.email,
      rol: usuari.rol,
      alumne_id: usuari.alumne_id ?? null,
      professor_id: usuari.professor_id ?? null
    },
    secret,
    {
      subject: String(usuari.id),
      expiresIn: process.env.JWT_EXPIRES_IN ?? '2h',
      issuer,
      audience
    }
  );
}

export function verifyToken(token) {
  try {
    const payload = jwt.verify(token, secret, { issuer, audience });

    return {
      id: Number(payload.sub),
      nom: payload.nom,
      email: payload.email,
      rol: payload.rol,
      alumneId: payload.alumne_id ?? null,
      professorId: payload.professor_id ?? null,
      exp: payload.exp
    };
  } catch {
    throw new UnauthorizedError('Token invàlid o caducat.');
  }
}

export function decodeToken(token) {
  return jwt.decode(token);
}
