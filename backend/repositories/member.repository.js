import pool from "../db.js";

// the sports of a member come from the teams the member is on
async function getSportsByMemberID(id) {
    const result = await pool.query(
        `SELECT DISTINCT sports.name
         FROM team_members
         JOIN teams ON teams.id = team_members.team_id
         JOIN sports ON sports.id = teams.sports_id
         WHERE team_members.member_id = $1
         ORDER BY sports.name`,
        [id]
    );

    return result.rows.map((row) => row.name);
}

export async function getMembers(){
    const result = await pool.query(`SELECT id, name, email, birth_date, gender FROM members ORDER BY id`);
    const members = result.rows;

    for (const member of members) {
        member.sports = await getSportsByMemberID(member.id);
    }

    return members;
}

export async function getMemberByID(id){
    const result = await pool.query(
        `SELECT id, name, email, birth_date, gender FROM members WHERE id = $1`,
        [id]
    );

    if (result.rowCount === 0) {
        return null;
    }

    const member = result.rows[0];
    member.sports = await getSportsByMemberID(member.id);
    return member;
}

export async function createMember(member) {
    const result = await pool.query(
        `INSERT INTO members (name, email, sports_id, birth_date, gender)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [member.name, member.email, member.sports_id, member.birth_date, member.gender]
    );
    const newMember = result.rows[0];

    await pool.query(
        `INSERT INTO team_members (team_id, member_id) VALUES ($1, $2)`,
        [member.team_id, newMember.id]
    );

    return newMember;
}

export async function updateMember(id, member) {
    const result = await pool.query(
        `UPDATE members SET name = $1, email = $2, birth_date = $3, gender = $4
         WHERE id = $5 RETURNING *`,
        [member.name, member.email, member.birth_date, member.gender, id]
    );

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
}

export async function deleteMember(id) {
    const result = await pool.query(`DELETE FROM members WHERE id = $1 RETURNING *`, [id]);

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
}