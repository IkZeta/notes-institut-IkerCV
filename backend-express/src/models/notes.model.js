import { pool } from '../config/db.js';

const SELECT_NOTES = `
  SELECT n.alumne_id, a.nom AS alumne_nom, c.nom AS curs_nom,
         m.id AS modul_id, m.codi AS modul_codi, m.nom AS modul_nom,
         n.valor, n.comentari, n.actualitzat_a
  FROM notes n
  JOIN alumnes a ON a.id = n.alumne_id
  JOIN moduls m ON m.id = n.modul_id
  JOIN cursos c ON c.id = m.curs_id
`;

export async function findByAlumne(alumneId) {
  const result = await pool.query(
    `${SELECT_NOTES}
     WHERE n.alumne_id = $1
     ORDER BY c.nom ASC, m.codi ASC`,
    [alumneId]
  );

  return result.rows;
}

export async function findByProfessor(professorId) {
  const result = await pool.query(
    `${SELECT_NOTES}
     JOIN professors_moduls pm ON pm.modul_id = n.modul_id AND pm.professor_id = $1
     ORDER BY a.nom ASC, c.nom ASC, m.codi ASC`,
    [professorId]
  );

  return result.rows;
}

export async function findByProfessorAndAlumne(professorId, alumneId) {
  const result = await pool.query(
    `${SELECT_NOTES}
     JOIN professors_moduls pm ON pm.modul_id = n.modul_id AND pm.professor_id = $1
     WHERE n.alumne_id = $2
     ORDER BY c.nom ASC, m.codi ASC`,
    [professorId, alumneId]
  );

  return result.rows;
}

export async function upsert({ alumneId, modulId, professorId, valor, comentari }) {
  const result = await pool.query(
    `INSERT INTO notes (alumne_id, modul_id, professor_id, valor, comentari)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (alumne_id, modul_id)
     DO UPDATE SET
       professor_id = EXCLUDED.professor_id,
       valor = EXCLUDED.valor,
       comentari = EXCLUDED.comentari,
       actualitzat_a = NOW()
     RETURNING alumne_id, modul_id, professor_id, valor, comentari, actualitzat_a`,
    [alumneId, modulId, professorId, valor, comentari]
  );

  return result.rows[0];
}
