import { pool } from '../config/db.js';

const COLUMNS = 'id, nom, curs, creat_a';

export async function findAll() {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM alumnes ORDER BY id ASC`
  );

  return result.rows;
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM alumnes WHERE id = $1`,
    [id]
  );

  return result.rows[0] ?? null;
}

export async function create({ nom, curs }) {
  const result = await pool.query(
    `INSERT INTO alumnes (nom, curs)
     VALUES ($1, $2)
     RETURNING ${COLUMNS}`,
    [nom, curs]
  );

  return result.rows[0];
}
