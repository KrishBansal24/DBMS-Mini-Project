const { getConnection } = require("../config/db");

async function executeQuery(sql, binds = {}, options = {}) {
  const connection = await getConnection();

  try {
    const result = await connection.execute(sql, binds, {
      autoCommit: true,
      ...options
    });

    return result;
  } finally {
    await connection.close();
  }
}

module.exports = {
  executeQuery
};
