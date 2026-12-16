import * as notesService from '../services/notes.service.js';
import { alumnesView } from '../views/alumnes.view.js';
import { noteView, notesView } from '../views/notes.view.js';

export async function getMyNotes(req, res) {
  const notes = await notesService.getMyNotes(req.user);

  res.json(notesView(notes));
}

export async function getNotesByAlumne(req, res) {
  const notes = await notesService.getNotesByAlumne(req.params.id, req.user);

  res.json(notesView(notes));
}

export async function getMyAlumnes(req, res) {
  const alumnes = await notesService.getMyAlumnes(req.user);

  res.json(alumnesView(alumnes));
}

export async function putNote(req, res) {
  const nota = await notesService.putNote(
    req.user,
    req.params.alumneId,
    req.params.modulId,
    req.body
  );

  res.json(noteView(nota));
}
