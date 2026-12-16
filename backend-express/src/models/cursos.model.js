import { pool } from '../config/db.js';

export async function findAll() {
  const result = await pool.query(
    'SELECT id, nom, descripcio FROM cursos ORDER BY id ASC'
  );

  return result.rows;
}
