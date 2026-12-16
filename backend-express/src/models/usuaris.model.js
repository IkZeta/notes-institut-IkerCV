import { pool } from '../config/db.js';

export async function findByEmail(email) {
  const result = await pool.query(
    `SELECT u.id, u.email, u.password_hash, u.rol, u.alumne_id, u.professor_id,
            COALESCE(a.nom, p.nom) AS nom
     FROM usuaris u
     LEFT JOIN alumnes a ON a.id = u.alumne_id
     LEFT JOIN professors p ON p.id = u.professor_id
     WHERE LOWER(u.email) = LOWER($1)`,
    [email]
  );

  return result.rows[0] ?? null;
}
