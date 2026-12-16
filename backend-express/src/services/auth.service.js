import bcrypt from 'bcryptjs';
import { UnauthorizedError, ValidationError } from '../errors/app-error.js';
import { frontendUrl } from '../config/env.js';
import * as usuarisModel from '../models/usuaris.model.js';
import { decodeToken, signToken } from '../utils/jwt.js';

function validateCredentials(body) {
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!email || !password) {
    throw new ValidationError('Cal indicar el correu i la contrasenya.');
  }

  return { email, password };
}

export async function login(body) {
  const { email, password } = validateCredentials(body);
  const usuari = await usuarisModel.findByEmail(email);

  if (!usuari || !(await bcrypt.compare(password, usuari.password_hash))) {
    throw new UnauthorizedError('Correu o contrasenya incorrectes.');
  }

  const token = signToken(usuari);
  const decoded = decodeToken(token);

  return {
    token,
    expira_a: new Date(decoded.exp * 1000).toISOString(),
    usuari: {
      id: usuari.id,
      email: usuari.email,
      nom: usuari.nom,
      rol: usuari.rol,
      alumneId: usuari.alumne_id,
      professorId: usuari.professor_id
    },
    redireccio: frontendUrl(
      usuari.rol === 'professor' ? '/avaluacio.html' : '/notes.html'
    )
  };
}
