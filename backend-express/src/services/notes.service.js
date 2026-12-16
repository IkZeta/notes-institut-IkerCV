import {
  ForbiddenError,
  NotFoundError,
  ValidationError
} from '../errors/app-error.js';
import * as alumnesModel from '../models/alumnes.model.js';
import * as matriculesModel from '../models/matricules.model.js';
import * as modulsModel from '../models/moduls.model.js';
import * as notesModel from '../models/notes.model.js';

function validateId(id, nom) {
  if (!/^\d+$/.test(String(id))) {
    throw new ValidationError(`L’id de ${nom} ha de ser un número.`);
  }

  return Number(id);
}

function validateNota(body) {
  const valor = Number(body?.valor);

  if (!Number.isFinite(valor) || valor < 0 || valor > 10) {
    throw new ValidationError('La nota ha de ser un número entre 0 i 10.');
  }

  const comentari = body?.comentari == null
    ? null
    : typeof body.comentari === 'string'
      ? body.comentari.trim().slice(0, 500) || null
      : null;

  return { valor: Math.round(valor * 100) / 100, comentari };
}

export async function getMyNotes(user) {
  if (user.rol === 'professor' && user.professorId) {
    return notesModel.findByProfessor(user.professorId);
  }

  if (user.rol === 'alumne' && user.alumneId) {
    return notesModel.findByAlumne(user.alumneId);
  }

  throw new ForbiddenError('No tens cap perfil associat a notes.');
}

export async function getNotesByAlumne(alumneIdParam, user) {
  const alumneId = validateId(alumneIdParam, 'l’alumne');
  const alumne = await alumnesModel.findById(alumneId);

  if (!alumne) {
    throw new NotFoundError(`No existeix cap alumne amb id ${alumneId}.`);
  }

  if (user.rol === 'alumne') {
    if (user.alumneId !== alumneId) {
      throw new ForbiddenError('Un alumne només pot consultar les seues notes.');
    }

    return notesModel.findByAlumne(alumneId);
  }

  if (user.rol === 'professor' && user.professorId) {
    const modulsComuns = await matriculesModel.countSharedWithProfessor(
      user.professorId,
      alumneId
    );

    if (modulsComuns === 0) {
      throw new ForbiddenError('Aquest alumne no està matriculat en els teus mòduls.');
    }

    return notesModel.findByProfessorAndAlumne(user.professorId, alumneId);
  }

  throw new ForbiddenError('No tens permís per consultar aquestes notes.');
}

export async function getMyAlumnes(user) {
  if (user.rol !== 'professor' || !user.professorId) {
    throw new ForbiddenError('Aquest recurs és només per a professors.');
  }

  return matriculesModel.findAlumnesByProfessor(user.professorId);
}

export async function putNote(user, alumneIdParam, modulIdParam, body) {
  if (user.rol !== 'professor' || !user.professorId) {
    throw new ForbiddenError('Només un professor pot puntuar alumnes.');
  }

  const alumneId = validateId(alumneIdParam, 'l’alumne');
  const modulId = validateId(modulIdParam, 'el mòdul');
  const { valor, comentari } = validateNota(body);

  const alumne = await alumnesModel.findById(alumneId);

  if (!alumne) {
    throw new NotFoundError(`No existeix cap alumne amb id ${alumneId}.`);
  }

  const assigned = await modulsModel.existsForProfessor(user.professorId, modulId);

  if (!assigned) {
    throw new ForbiddenError('Aquest mòdul no està assignat a aquest professor.');
  }

  const enrolled = await matriculesModel.exists(alumneId, modulId);

  if (!enrolled) {
    throw new NotFoundError('L’alumne no està matriculat en aquest mòdul.');
  }

  return notesModel.upsert({
    alumneId,
    modulId,
    professorId: user.professorId,
    valor,
    comentari
  });
}
