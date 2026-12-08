import pg from "pg";
import config from "../config.js";

const { Pool } = pg;
const connectionString = config.databaseUrl;

const pool = new Pool({ connectionString });

pool.on("error", (err) =>
  console.error("Connessione inattiva del pool chiusa:", err),
);

export default pool;
