const express = require('express');
const StockTransaction = require('../models/StockTransaction');
const authenticateToken = require('../middleware/auth');
const db = require('../config/database');
const router = express.Router();

// Available stock report
router.get('/available-stock', authenticateToken, (req, res) => {
  StockTransaction.getAvailableStock((err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Stock in report — filter by date range
router.get('/stock-in', authenticateToken, (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) return res.status(400).json({ error: 'startDate and endDate are required' });
  const sql = `SELECT st.transactionDate, p.productCode, p.productName, w.warehouseName,
               st.quantityMoved FROM stock_transactions st
               JOIN products p ON st.productCode = p.productCode
               JOIN warehouses w ON st.warehouseCode = w.warehouseCode
               WHERE st.transactionType = 'IN'
               AND DATE(st.transactionDate) BETWEEN ? AND ?
               ORDER BY st.transactionDate DESC`;
  db.query(sql, [startDate, endDate], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Stock out report — filter by date range
router.get('/stock-out', authenticateToken, (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) return res.status(400).json({ error: 'startDate and endDate are required' });
  const sql = `SELECT st.transactionDate, p.productCode, p.productName, w.warehouseName,
               st.quantityMoved FROM stock_transactions st
               JOIN products p ON st.productCode = p.productCode
               JOIN warehouses w ON st.warehouseCode = w.warehouseCode
               WHERE st.transactionType = 'OUT'
               AND DATE(st.transactionDate) BETWEEN ? AND ?
               ORDER BY st.transactionDate DESC`;
  db.query(sql, [startDate, endDate], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Daily report — grouped by day within date range
router.get('/daily', authenticateToken, (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) return res.status(400).json({ error: 'startDate and endDate are required' });
  const sql = `SELECT
    DATE(st.transactionDate) as date,
    SUM(CASE WHEN st.transactionType='IN' THEN st.quantityMoved ELSE 0 END) as totalIn,
    SUM(CASE WHEN st.transactionType='OUT' THEN st.quantityMoved ELSE 0 END) as totalOut,
    COUNT(*) as totalTransactions
    FROM stock_transactions st
    WHERE DATE(st.transactionDate) BETWEEN ? AND ?
    GROUP BY DATE(st.transactionDate)
    ORDER BY date ASC`;
  db.query(sql, [startDate, endDate], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Weekly report — grouped by week within date range
router.get('/weekly', authenticateToken, (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) return res.status(400).json({ error: 'startDate and endDate are required' });
  const sql = `SELECT
    YEAR(st.transactionDate) as year,
    WEEK(st.transactionDate, 1) as week,
    MIN(DATE(st.transactionDate)) as weekStart,
    MAX(DATE(st.transactionDate)) as weekEnd,
    SUM(CASE WHEN st.transactionType='IN' THEN st.quantityMoved ELSE 0 END) as totalIn,
    SUM(CASE WHEN st.transactionType='OUT' THEN st.quantityMoved ELSE 0 END) as totalOut,
    COUNT(*) as totalTransactions
    FROM stock_transactions st
    WHERE DATE(st.transactionDate) BETWEEN ? AND ?
    GROUP BY year, week
    ORDER BY year ASC, week ASC`;
  db.query(sql, [startDate, endDate], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

// Monthly report — grouped by month within date range
router.get('/monthly', authenticateToken, (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate) return res.status(400).json({ error: 'startDate and endDate are required' });
  const sql = `SELECT
    YEAR(st.transactionDate) as year,
    MONTH(st.transactionDate) as month,
    SUM(CASE WHEN st.transactionType='IN' THEN st.quantityMoved ELSE 0 END) as totalIn,
    SUM(CASE WHEN st.transactionType='OUT' THEN st.quantityMoved ELSE 0 END) as totalOut,
    COUNT(*) as totalTransactions
    FROM stock_transactions st
    WHERE DATE(st.transactionDate) BETWEEN ? AND ?
    GROUP BY year, month
    ORDER BY year ASC, month ASC`;
  db.query(sql, [startDate, endDate], (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

module.exports = router;
