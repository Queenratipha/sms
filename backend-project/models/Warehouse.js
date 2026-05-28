const db = require('../config/database');

class Warehouse {
  static create(warehouseData, callback) {
    const { warehouseCode, warehouseName, warehouseLocation } = warehouseData;
    const sql = 'INSERT INTO warehouses (warehouseCode, warehouseName, warehouseLocation) VALUES (?, ?, ?)';
    db.query(sql, [warehouseCode, warehouseName, warehouseLocation], callback);
  }

  static findAll(callback) {
    const sql = 'SELECT * FROM warehouses ORDER BY warehouseName';
    db.query(sql, callback);
  }

  static findByCode(warehouseCode, callback) {
    const sql = 'SELECT * FROM warehouses WHERE warehouseCode = ?';
    db.query(sql, [warehouseCode], callback);
  }
}

module.exports = Warehouse;