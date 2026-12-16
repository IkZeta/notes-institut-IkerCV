import * as cursosModel from '../models/cursos.model.js';

export async function getCursos() {
  return cursosModel.findAll();
}
