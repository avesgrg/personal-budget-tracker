const pool = require('../config/database');

class Transaction {
  static async create({ user_id, type, amount, category, description, date }) {
    const query = `
      INSERT INTO transactions (user_id, type, amount, category, description, date)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const values = [user_id, type, amount, category, description, date];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByUser(user_id) {
    const query = 'SELECT * FROM transactions WHERE user_id = $1 ORDER BY date DESC';
    const result = await pool.query(query, [user_id]);
    return result.rows;
  }

  static async delete(id, user_id) {
    const query = 'DELETE FROM transactions WHERE id = $1 AND user_id = $2 RETURNING *';
    const result = await pool.query(query, [id, user_id]);
    return result.rows[0];
  }

  static async getSummary(user_id) {
    const query = `
      SELECT 
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as total_income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as total_expense,
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE -amount END), 0) as balance
      FROM transactions 
      WHERE user_id = $1
    `;
    const result = await pool.query(query, [user_id]);
    return result.rows[0];
  }
}

module.exports = Transaction;