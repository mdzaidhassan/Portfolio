import fs from "fs";
import path from "path";
import pg from "pg";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

const { Pool } = pg;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const useSSL = process.env.DATABASE_SSL === "true";

function getDatabaseName(connectionString) {
  const parsedUrl = new URL(connectionString);
  return parsedUrl.pathname.replace(/^\/+/, "");
}

function getAdminConnectionString(connectionString) {
  const parsedUrl = new URL(connectionString);
  parsedUrl.pathname = "/postgres";
  return parsedUrl.toString();
}

async function ensureDatabaseExists() {
  const databaseName = getDatabaseName(process.env.DATABASE_URL);

  if (!databaseName) {
    throw new Error("DATABASE_URL must include a database name.");
  }

  const adminPool = new Pool({
    connectionString: getAdminConnectionString(process.env.DATABASE_URL),
    ssl: useSSL ? { rejectUnauthorized: false } : false,
  });

  try {
    const { rows } = await adminPool.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [databaseName],
    );

    if (rows.length === 0) {
      console.log(`Database "${databaseName}" does not exist. Creating it...`);
      await adminPool.query(`CREATE DATABASE "${databaseName}"`);
      console.log(`Database "${databaseName}" created successfully.`);
    } else {
      console.log(`Database "${databaseName}" already exists.`);
    }
  } finally {
    await adminPool.end();
  }
}

async function applySchema() {
  const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf-8");
  const targetPool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: useSSL ? { rejectUnauthorized: false } : false,
  });

  try {
    console.log("Applying schema...");
    await targetPool.query(schema);
    console.log("Schema applied successfully.");
  } finally {
    await targetPool.end();
  }
}

async function main() {
  await ensureDatabaseExists();
  await applySchema();
}

main().catch((err) => {
  console.error("Failed to apply schema:", err.message);
  process.exit(1);
});
