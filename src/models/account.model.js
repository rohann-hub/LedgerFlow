const { pool } = require("../config/db");

function mapAccount(row) {
  if (!row) return null;
  return {
    _id: row.id,
    user: row.user_id,
    status: row.status,
    currency: row.currency,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function create({ user, status = "ACTIVE", currency = "INR" }) {
  const { rows } = await pool.query(
    `INSERT INTO accounts (user_id, status, currency)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [user, status, currency]
  );
  return mapAccount(rows[0]);
}

async function findByUser(userId) {
  const { rows } = await pool.query(
    "SELECT * FROM accounts WHERE user_id = $1 ORDER BY created_at DESC",
    [userId]
  );
  return rows.map(mapAccount);
}

async function findById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM accounts WHERE id = $1 LIMIT 1",
    [id]
  );
  return mapAccount(rows[0]);
}

async function findOne({ _id, user }) {
  if (_id && user) {
    const { rows } = await pool.query(
      "SELECT * FROM accounts WHERE id = $1 AND user_id = $2 LIMIT 1",
      [_id, user]
    );
    return mapAccount(rows[0]);
  }
  if (_id) return findById(_id);
  if (user) {
    const { rows } = await pool.query(
      "SELECT * FROM accounts WHERE user_id = $1 LIMIT 1",
      [user]
    );
    return mapAccount(rows[0]);
  }
  return null;
}

async function getBalance(accountId) {
  const { rows } = await pool.query(
    `SELECT
       COALESCE(SUM(CASE WHEN type = 'CREDIT' THEN amount ELSE 0 END), 0) -
       COALESCE(SUM(CASE WHEN type = 'DEBIT'  THEN amount ELSE 0 END), 0) AS balance
     FROM ledger
     WHERE account_id = $1`,
    [accountId]
  );
  return rows.length ? Number(rows[0].balance) : 0;
}

async function deleteOrClose(accountId, userId) {
  try {
    const { rows } = await pool.query(
      "DELETE FROM accounts WHERE id = $1 AND user_id = $2 RETURNING id",
      [accountId, userId]
    );
    if (!rows.length) return null;
    return { action: "deleted", accountId: rows[0].id };
  } catch (err) {
    // Immutable ledger/transaction foreign key: close account instead of deleting history
    if (err.code === "23503") {
      const { rows } = await pool.query(
        `UPDATE accounts
         SET status = 'CLOSED', updated_at = NOW()
         WHERE id = $1 AND user_id = $2
         RETURNING *`,
        [accountId, userId]
      );
      return { action: "closed", account: mapAccount(rows[0]) };
    }
    throw err;
  }
}

module.exports = {
  create,
  findByUser,
  findById,
  findOne,
  getBalance,
  deleteOrClose,
};
