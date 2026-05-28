const db = require('../config/database');

class StockTransaction {
  static create(transactionData, callback) {
    const { productCode, warehouseCode, transactionDate, quantityMoved, transactionType } = transactionData;
    const sql = 'INSERT INTO stock_transactions (productCode, warehouseCode, transactionDate, quantityMoved, transactionType) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [productCode, warehouseCode, transactionDate, quantityMoved, transactionType], callback);
  }

  static findAll(callback) {
    const sql = `SELECT st.id, st.productCode, p.productName, st.warehouseCode, w.warehouseName, 
                 st.transactionDate, st.quantityMoved, st.transactionType 
                 FROM stock_transactions st 
                 JOIN products p ON st.productCode = p.productCode 
                 JOIN warehouses w ON st.warehouseCode = w.warehouseCode 
                 ORDER BY st.transactionDate DESC, st.id DESC`;
    db.query(sql, callback);
  }

  static findById(id, callback) {
    const sql = `SELECT st.id, st.productCode, p.productName, st.warehouseCode, w.warehouseName, 
                 st.transactionDate, st.quantityMoved, st.transactionType 
                 FROM stock_transactions st 
                 JOIN products p ON st.productCode = p.productCode 
                 JOIN warehouses w ON st.warehouseCode = w.warehouseCode 
                 WHERE st.id = ?`;
    db.query(sql, [id], callback);
  }

  static update(id, transactionData, callback) {
    const { productCode, warehouseCode, transactionDate, quantityMoved, transactionType } = transactionData;
    const sql = 'UPDATE stock_transactions SET productCode = ?, warehouseCode = ?, transactionDate = ?, quantityMoved = ?, transactionType = ? WHERE id = ?';
    db.query(sql, [productCode, warehouseCode, transactionDate, quantityMoved, transactionType, id], callback);
  }

  static delete(id, callback) {
    const sql = 'DELETE FROM stock_transactions WHERE id = ?';
    db.query(sql, [id], callback);
  }

  static getDailyReports(callback) {
    const sql = `SELECT DATE(transactionDate) as date, 
                 SUM(CASE WHEN transactionType = 'IN' THEN quantityMoved ELSE 0 END) as totalIn,
                 SUM(CASE WHEN transactionType = 'OUT' THEN quantityMoved ELSE 0 END) as totalOut,
                 COUNT(*) as totalTransactions
                 FROM stock_transactions 
                 WHERE DATE(transactionDate) = CURDATE() 
                 GROUP BY DATE(transactionDate)`;
    db.query(sql, callback);
  }

  static getWeeklyReports(callback) {
    const sql = `SELECT YEARWEEK(transactionDate) as week, 
                 SUM(CASE WHEN transactionType = 'IN' THEN quantityMoved ELSE 0 END) as totalIn,
                 SUM(CASE WHEN transactionType = 'OUT' THEN quantityMoved ELSE 0 END) as totalOut,
                 COUNT(*) as totalTransactions
                 FROM stock_transactions 
                 WHERE YEARWEEK(transactionDate) = YEARWEEK(NOW()) 
                 GROUP BY YEARWEEK(transactionDate)`;
    db.query(sql, callback);
  }

  static getMonthlyReports(callback) {
    const sql = `SELECT YEAR(transactionDate) as year, MONTH(transactionDate) as month,
                 SUM(CASE WHEN transactionType = 'IN' THEN quantityMoved ELSE 0 END) as totalIn,
                 SUM(CASE WHEN transactionType = 'OUT' THEN quantityMoved ELSE 0 END) as totalOut,
                 COUNT(*) as totalTransactions
                 FROM stock_transactions 
                 WHERE YEAR(transactionDate) = YEAR(NOW()) AND MONTH(transactionDate) = MONTH(NOW()) 
                 GROUP BY YEAR(transactionDate), MONTH(transactionDate)`;
    db.query(sql, callback);
  }

  static getAvailableStock(callback) {
    const sql = `SELECT p.productCode, p.productName, p.category, p.quantityInStock, p.unitPrice, 
                 p.supplierName, p.dateReceived,
                 SUM(CASE WHEN st.transactionType = 'IN' THEN st.quantityMoved ELSE 0 END) as totalIn,
                 SUM(CASE WHEN st.transactionType = 'OUT' THEN st.quantityMoved ELSE 0 END) as totalOut,
                 (p.quantityInStock + 
                  COALESCE(SUM(CASE WHEN st.transactionType = 'IN' THEN st.quantityMoved ELSE 0 END), 0) - 
                  COALESCE(SUM(CASE WHEN st.transactionType = 'OUT' THEN st.quantityMoved ELSE 0 END), 0)) as currentStock
                 FROM products p 
                 LEFT JOIN stock_transactions st ON p.productCode = st.productCode 
                 GROUP BY p.productCode, p.productName, p.category, p.quantityInStock, p.unitPrice, p.supplierName, p.dateReceived`;
    db.query(sql, callback);
  }
}

module.exports = StockTransaction;