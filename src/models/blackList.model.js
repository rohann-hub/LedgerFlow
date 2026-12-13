const { pool } = require("../config/db");

async function isBlacklisted(token) {
  const { rows } = await pool.query(
    "SELECT 1 FROM token_blacklist WHERE token = $1 LIMIT 1",
    [token]
  );
  return rows.length > 0;
}

async function create({ token }) {
  await pool.query(
    `INSERT INTO token_blacklist (token)
     VALUES ($1)
     ON CONFLICT (token) DO NOTHING`,
    [token]
  );
}

module.exports = {
  isBlacklisted,
  create,
};
