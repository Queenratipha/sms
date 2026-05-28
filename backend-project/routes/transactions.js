const express = require('express');
const StockTransaction = require('../models/StockTransaction');
const Product = require('../models/Product');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

// Create new transaction
router.post('/', authenticateToken, (req, res) => {
  const { productCode, warehouseCode, transactionDate, quantityMoved, transactionType } = req.body;
  
  if (!productCode || !warehouseCode || !transactionDate || !quantityMoved || !transactionType) {
    return res.status(400).json({ error: 'Required fields are missing' });
  }

  if (!['IN', 'OUT'].includes(transactionType)) {
    return res.status(400).json({ error: 'Transaction type must be IN or OUT' });
  }

  // Check if product exists
  Product.findByCode(productCode, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const transactionData = {
      productCode,
      warehouseCode,
      transactionDate,
      quantityMoved,
      transactionType
    };

    StockTransaction.create(transactionData, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to create transaction' });
      }
      res.status(201).json({ message: 'Transaction created successfully', transactionId: result.insertId });
    });
  });
});

// Get all transactions
router.get('/', authenticateToken, (req, res) => {
  StockTransaction.findAll((err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// Get transaction by ID
router.get('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  StockTransaction.findById(id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    res.json(results[0]);
  });
});

// Update transaction
router.put('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { productCode, warehouseCode, transactionDate, quantityMoved, transactionType } = req.body;
  
  if (!productCode || !warehouseCode || !transactionDate || !quantityMoved || !transactionType) {
    return res.status(400).json({ error: 'Required fields are missing' });
  }

  if (!['IN', 'OUT'].includes(transactionType)) {
    return res.status(400).json({ error: 'Transaction type must be IN or OUT' });
  }

  const transactionData = {
    productCode,
    warehouseCode,
    transactionDate,
    quantityMoved,
    transactionType
  };

  StockTransaction.update(id, transactionData, (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to update transaction' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    res.json({ message: 'Transaction updated successfully' });
  });
});

// Delete transaction
router.delete('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  StockTransaction.delete(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    res.json({ message: 'Transaction deleted successfully' });
  });
});

module.exports = router;