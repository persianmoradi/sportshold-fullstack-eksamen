import "dotenv/config";
import pg from "pg";
const { Pool } = pg;

pg.types.setTypeParser(1082, (value) => value);
pg.types.setTypeParser(1114, (value) => value.replace(" ", "T"));

const pool = new Pool({
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD
});

export default pool;