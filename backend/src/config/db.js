const mysql = require("mysql2/promise");

let pool;

function getDbName() {
  const dbName = process.env.MYSQL_DATABASE;

  if (!dbName) {
    throw new Error("MYSQL_DATABASE is required");
  }

  if (!/^[a-zA-Z0-9_]+$/.test(dbName)) {
    throw new Error("MYSQL_DATABASE can only contain letters, numbers, and underscores");
  }

  return dbName;
}

async function ensureDatabaseExists() {
  const dbName = getDbName();
  const connection = await mysql.createConnection({
    host: process.env.MYSQL_HOST || "localhost",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD
  });

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await connection.end();
  }
}

async function initDB() {
  if (pool) {
    return pool;
  }

  await ensureDatabaseExists();

  pool = mysql.createPool({
    host: process.env.MYSQL_HOST || "localhost",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: Number(process.env.MYSQL_POOL_LIMIT || 10),
    namedPlaceholders: false
  });

  // Validate configuration early so startup fails fast on wrong credentials.
  const connection = await pool.getConnection();
  connection.release();

  return pool;
}

async function getConnection() {
  if (!pool) {
    await initDB();
  }

  return pool.getConnection();
}

async function closeDB() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

module.exports = {
  initDB,
  getConnection,
  closeDB
};
