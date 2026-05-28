const db = require('../config/database');

class Product {
  static create(productData, callback) {
    const { productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived } = productData;
    const sql = 'INSERT INTO products (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived], callback);
  }

  static findAll(callback) {
    const sql = 'SELECT * FROM products ORDER BY productName';
    db.query(sql, callback);
  }

  static findByCode(productCode, callback) {
    const sql = 'SELECT * FROM products WHERE productCode = ?';
    db.query(sql, [productCode], callback);
  }
}

module.exports = Product;