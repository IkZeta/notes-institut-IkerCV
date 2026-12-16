import { pool } from '../config/db.js';

export async function findByAlumne(alumneId) {
  const result = await pool.query(
    `SELECT m.id, m.codi, m.nom, c.nom AS curs_nom
     FROM moduls m
     JOIN cursos c ON c.id = m.curs_id
     JOIN matricules ma ON ma.modul_id = m.id
     WHERE ma.alumne_id = $1
     ORDER BY c.nom ASC, m.codi ASC`,
    [alumneId]
  );

  return result.rows;
}

export async function findByProfessor(professorId) {
  const result = await pool.query(
    `SELECT m.id, m.codi, m.nom, c.nom AS curs_nom
     FROM moduls m
     JOIN cursos c ON c.id = m.curs_id
     JOIN professors_moduls pm ON pm.modul_id = m.id
     WHERE pm.professor_id = $1
     ORDER BY c.nom ASC, m.codi ASC`,
    [professorId]
  );

  return result.rows;
}

export async function existsForProfessor(professorId, modulId) {
  const result = await pool.query(
    `SELECT 1
     FROM professors_moduls
     WHERE professor_id = $1 AND modul_id = $2`,
    [professorId, modulId]
  );

  return result.rowCount > 0;
}
