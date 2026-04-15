const { getConnection } = require("../config/db");

async function executeQuery(sql, params = []) {
  const connection = await getConnection();

  try {
    const [rows, meta] = await connection.execute(sql, params);
    return {
      rows: Array.isArray(rows) ? rows : [],
      insertId: meta?.insertId,
      rowsAffected: meta?.affectedRows ?? 0
    };
  } finally {
    connection.release();
  }
}

module.exports = {
  executeQuery
};
