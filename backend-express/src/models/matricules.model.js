import { pool } from '../config/db.js';

export async function exists(alumneId, modulId) {
  const result = await pool.query(
    `SELECT 1
     FROM matricules
     WHERE alumne_id = $1 AND modul_id = $2`,
    [alumneId, modulId]
  );

  return result.rowCount > 0;
}

export async function countSharedWithProfessor(professorId, alumneId) {
  const result = await pool.query(
    `SELECT COUNT(DISTINCT ma.modul_id)::int AS total
     FROM matricules ma
     JOIN professors_moduls pm ON pm.modul_id = ma.modul_id
     WHERE pm.professor_id = $1 AND ma.alumne_id = $2`,
    [professorId, alumneId]
  );

  return result.rows[0].total;
}

export async function findAlumnesByProfessor(professorId) {
  const result = await pool.query(
    `SELECT DISTINCT a.id, a.nom, a.curs
     FROM alumnes a
     JOIN matricules ma ON ma.alumne_id = a.id
     JOIN professors_moduls pm ON pm.modul_id = ma.modul_id
     WHERE pm.professor_id = $1
     ORDER BY a.nom ASC`,
    [professorId]
  );

  return result.rows;
}
