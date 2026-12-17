import pool from "../db.js";

export async function getCoaches() {
    const result = await pool.query(`SELECT * FROM coaches`);

    return result.rows;
}

export async function getCoachByID(id) {
    const result = await pool.query(
        `SELECT * FROM coaches WHERE id = $1`,
        [id]
    );

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
}

export async function createCoach(coach) {
    const result = await pool.query(
        `INSERT INTO coaches (name, sports_id) values ($1, $2) RETURNING *`,
        [coach.name, coach.sports_id]
    );

    return result.rows[0];
}

export async function coachLeadsTeam(id) {
  const result = await pool.query(
    `SELECT 1 FROM teams WHERE coach_id = $1 LIMIT 1`,
    [id]
  );

  return result.rowCount > 0;
}

export async function updateCoach(id, coach) {
  const result = await pool.query(
    `UPDATE coaches SET name = $1, sports_id = $2 WHERE id = $3 RETURNING *`,
    [coach.name, coach.sports_id, id]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}

export async function deleteCoach(id) {
    const result = await pool.query(`DELETE FROM coaches WHERE id = $1`, [id]);

    return result.rowCount > 0;
}