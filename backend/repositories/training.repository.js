import pool from "../db.js";

export async function getTrainings(){
    const result = await pool.query (`SELECT * FROM trainings ORDER BY id`)

    return result.rows;
}

export async function getTrainingByID(id) {
    const result = await pool.query (`SELECT * FROM trainings WHERE id = $1`, [id])

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows [0];
}

export async function createTraining(training) {
    const result = await pool.query (`INSERT INTO trainings (team_id, starts_at, ends_at, facility_id) VALUES ($1, $2, $3, $4) RETURNING *`,
    [training.team_id, training.starts_at, training.ends_at, training.facility_id]
    );

    return result.rows[0];

}

export async function updateTraining(id, training){
    const result = await pool.query(
        `UPDATE trainings SET team_id = $1, starts_at = $2, ends_at = $3, facility_id = $4
         WHERE id = $5 RETURNING *`,
        [training.team_id, training.starts_at, training.ends_at, training.facility_id, id]
    );

    if (result.rowCount === 0) {
        return null;
    }

    return result.rows[0];
}

export async function deleteTraining(id) {
    const result = await pool.query (`DELETE FROM trainings WHERE id =$1`, [id]);
    return result.rowCount > 0;
}

export async function findDoubleBooking(training, ignoreId = 0) {
    const result = await pool.query(
        `SELECT trainings.id
         FROM trainings
         JOIN teams ON teams.id = trainings.team_id
         WHERE trainings.id <> $5
           AND trainings.starts_at < $4
           AND trainings.ends_at > $3
           AND (trainings.facility_id = $2
                OR trainings.team_id = $1
                OR teams.coach_id = (SELECT coach_id FROM teams WHERE id = $1))
         LIMIT 1`,
        [training.team_id, training.facility_id, training.starts_at, training.ends_at, ignoreId]
    );

    return result.rowCount > 0;
}

export async function coachIsBusy(coachId, teamId) {
    const result = await pool.query(
        `SELECT 1
         FROM trainings AS team_training
         JOIN trainings AS coach_training
           ON team_training.starts_at < coach_training.ends_at
          AND team_training.ends_at > coach_training.starts_at
         JOIN teams ON teams.id = coach_training.team_id
         WHERE team_training.team_id = $2
           AND teams.id <> $2
           AND teams.coach_id = $1
         LIMIT 1`,
        [coachId, teamId]
    );

    return result.rowCount > 0;
}