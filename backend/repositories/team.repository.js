import pool from "../db.js";

// ---------- teams ----------

export async function getTeams() {
  const result = await pool.query(`SELECT * FROM teams ORDER BY id`);
  return result.rows;
}

export async function getTeamByID(id) {
  const result = await pool.query(`SELECT * FROM teams WHERE id = $1`, [id]);

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}

export async function createTeam(team) {
  const result = await pool.query(
    `INSERT INTO teams (name, sports_id, coach_id, gender, age_group, max_members)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [team.name, team.sports_id, team.coach_id, team.gender, team.age_group, team.max_members]
  );

  return result.rows[0];
}

export async function updateTeam(id, team) {
  const result = await pool.query(
    `UPDATE teams SET name = $1, sports_id = $2, coach_id = $3, gender = $4, age_group = $5, max_members = $6
     WHERE id = $7 RETURNING *`,
    [team.name, team.sports_id, team.coach_id, team.gender, team.age_group, team.max_members, id]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}

export async function deleteTeam(id) {
  const result = await pool.query(`DELETE FROM teams WHERE id = $1`, [id]);
  return result.rowCount > 0;
}

// ---------- team_members ----------

export async function getTeamMemberIDs(teamId) {
  const result = await pool.query(
    `SELECT member_id FROM team_members WHERE team_id = $1 ORDER BY member_id`,
    [teamId]
  );
  return result.rows.map((row) => row.member_id);
}

export async function setTeamMembers(teamId, memberIds) {
  await pool.query(`DELETE FROM team_members WHERE team_id = $1`, [teamId]);

  for (const memberId of memberIds) {
    await pool.query(
      `INSERT INTO team_members (team_id, member_id) VALUES ($1, $2)`,
      [teamId, memberId]
    );
  }
}

export async function getTeamsByMemberID(memberId) {
  const result = await pool.query(
    `SELECT teams.*
     FROM teams
     JOIN team_members ON team_members.team_id = teams.id
     WHERE team_members.member_id = $1`,
    [memberId]
  );
  return result.rows;
}
