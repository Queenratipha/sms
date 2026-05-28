const db = require('../config/database');

class User {
  static create(username, password, callback) {
    const sql = 'INSERT INTO users (username, password) VALUES (?, ?)';
    db.query(sql, [username, password], callback);
  }

  static findByUsername(username, callback) {
    const sql = 'SELECT * FROM users WHERE username = ?';
    db.query(sql, [username], callback);
  }

  static findAll(callback) {
    const sql = 'SELECT id, username, created_at FROM users';
    db.query(sql, callback);
  }
}

module.exports = User;