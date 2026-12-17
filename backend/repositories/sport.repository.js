import pool from "../db.js";

export async function getSports() {
    const result = await pool.query(`SELECT * FROM sports`);

    return result.rows;
}

export async function getSportByID(id) {
    const result = await pool.query(
        `SELECT * FROM sports WHERE id = $1`,
        [id]
    );

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
}

export async function createSport(sport) {
    const result = await pool.query(
        `INSERT INTO sports (name) values ($1) RETURNING *`,
        [sport.name]
    );

    return result.rows[0];
}

export async function updateSport(id, sport) {
  const result = await pool.query(
    `UPDATE sports SET name = $1 WHERE id = $2 RETURNING *`,
    [sport.name, id]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}

export async function deleteSport(id) {
  const result = await pool.query(`DELETE FROM sports WHERE id = $1 RETURNING *`, [id]);

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}
