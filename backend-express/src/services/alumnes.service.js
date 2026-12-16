import { NotFoundError, ValidationError } from '../errors/app-error.js';
import * as alumnesModel from '../models/alumnes.model.js';

function validateId(id) {
  if (!/^\d+$/.test(String(id))) {
    throw new ValidationError('L’id de l’alumne ha de ser un número.');
  }
}

function validateAlumne(body) {
  const nom = typeof body?.nom === 'string' ? body.nom.trim() : '';
  const curs = typeof body?.curs === 'string' ? body.curs.trim() : '';

  if (!nom || !curs) {
    throw new ValidationError('Cal indicar el nom i el curs de l’alumne.');
  }

  return { nom, curs };
}

export async function getAlumnes() {
  return alumnesModel.findAll();
}

export async function getAlumneById(id) {
  validateId(id);

  const alumne = await alumnesModel.findById(id);

  if (!alumne) {
    throw new NotFoundError(`No existeix cap alumne amb id ${id}.`);
  }

  return alumne;
}

export async function createAlumne(body) {
  const alumne = validateAlumne(body);

  return alumnesModel.create(alumne);
}
