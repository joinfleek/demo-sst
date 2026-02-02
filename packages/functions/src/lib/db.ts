import { Pool } from "pg";
import { Resource } from "sst";

let pool: Pool | null = null;

export function getDb() {
  if (!pool) {
    pool = new Pool({
      host: Resource.MyDatabase.host,
      port: Resource.MyDatabase.port,
      user: Resource.MyDatabase.username,
      password: Resource.MyDatabase.password,
      database: Resource.MyDatabase.database,
      ssl: {
        rejectUnauthorized: false,
      },
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    });
  }
  return pool;
}

export function getConnectionDetails() {
  return {
    host: Resource.MyDatabase.host,
    port: Resource.MyDatabase.port,
    database: Resource.MyDatabase.database,
    username: Resource.MyDatabase.username,
    password: Resource.MyDatabase.password,
  };
}

export async function initializeDatabase() {
  const db = getDb();

  // Create users table if it doesn't exist
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}
