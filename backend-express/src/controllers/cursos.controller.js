import * as cursosService from '../services/cursos.service.js';
import { cursosView } from '../views/cursos.view.js';

export async function getCursos(req, res) {
  const cursos = await cursosService.getCursos();

  res.json(cursosView(cursos));
}
