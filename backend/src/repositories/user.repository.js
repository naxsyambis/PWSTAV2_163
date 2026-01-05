const db = require('../config/db');

exports.findByEmail = async (email) => {
  const [rows] = await db.query(
    'SELECT * FROM users WHERE email = ?',
    [email]
  );
  return rows[0];
};

exports.create = async (user) => {
  await db.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [user.name, user.email, user.password, user.role]
  );
};

exports.findAll = async () => {
  const [rows] = await db.query(
    'SELECT id, name, email, role, created_at FROM users'
  );
  return rows;
};

exports.deleteById = async (id) => {
  await db.query('DELETE FROM users WHERE id = ?', [id]);
};
