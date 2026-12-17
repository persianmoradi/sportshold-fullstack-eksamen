import pool from "../db.js";

export async function getFacilities() {
    const result = await pool.query(`SELECT * FROM facilities`);

    return result.rows;
}

export async function getFacilityByID(id) {
    const result = await pool.query(
        `SELECT * FROM facilities WHERE id = $1`,
        [id]
    );

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
}

export async function createFacility(facility) {
    const result = await pool.query(
        `INSERT INTO facilities (name, type) values ($1, $2) RETURNING *`,
        [facility.name, facility.type]
    );

    return result.rows[0];
}

export async function updateFacility(id, facility) {
  const result = await pool.query(
    `UPDATE facilities SET name = $1, type = $2 WHERE id = $3 RETURNING *`,
    [facility.name, facility.type, id]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}

export async function deleteFacility(id) {
    const result = await pool.query(`DELETE FROM facilities WHERE id = $1 RETURNING *`, [id]);

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
}
