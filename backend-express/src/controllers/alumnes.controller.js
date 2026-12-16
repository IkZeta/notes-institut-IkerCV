import * as alumnesService from '../services/alumnes.service.js';
import { alumneView, alumnesView } from '../views/alumnes.view.js';

export async function getAlumnes(req, res) {
  const alumnes = await alumnesService.getAlumnes();

  res.json(alumnesView(alumnes));
}

export async function getAlumneById(req, res) {
  const alumne = await alumnesService.getAlumneById(req.params.id);

  res.json(alumneView(alumne));
}

export async function createAlumne(req, res) {
  const alumne = await alumnesService.createAlumne(req.body);

  res.status(201).json(alumneView(alumne));
}
