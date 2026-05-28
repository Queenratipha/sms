const express = require('express');
const Product = require('../models/Product');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

// Create new product
router.post('/', authenticateToken, (req, res) => {
  const { productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived } = req.body;
  
  if (!productCode || !productName || !category || !unitPrice || !supplierName) {
    return res.status(400).json({ error: 'Required fields are missing' });
  }

  // Check if product code already exists
  Product.findByCode(productCode, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (results.length > 0) {
      return res.status(400).json({ error: 'Product code already exists' });
    }

    const productData = {
      productCode,
      productName,
      category,
      quantityInStock: quantityInStock || 0,
      unitPrice,
      supplierName,
      dateReceived: dateReceived || new Date()
    };

    Product.create(productData, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to create product' });
      }
      res.status(201).json({ message: 'Product created successfully', productCode });
    });
  });
});

// Get all products
router.get('/', authenticateToken, (req, res) => {
  Product.findAll((err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// Get product by code
router.get('/:code', authenticateToken, (req, res) => {
  const { code } = req.params;
  Product.findByCode(code, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(results[0]);
  });
});

module.exports = router;