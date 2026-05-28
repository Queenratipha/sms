const express = require('express');
const Warehouse = require('../models/Warehouse');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

// Create new warehouse
router.post('/', authenticateToken, (req, res) => {
  const { warehouseCode, warehouseName, warehouseLocation } = req.body;
  
  if (!warehouseCode || !warehouseName || !warehouseLocation) {
    return res.status(400).json({ error: 'Required fields are missing' });
  }

  // Check if warehouse code already exists
  Warehouse.findByCode(warehouseCode, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (results.length > 0) {
      return res.status(400).json({ error: 'Warehouse code already exists' });
    }

    const warehouseData = {
      warehouseCode,
      warehouseName,
      warehouseLocation
    };

    Warehouse.create(warehouseData, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to create warehouse' });
      }
      res.status(201).json({ message: 'Warehouse created successfully', warehouseCode });
    });
  });
});

// Get all warehouses
router.get('/', authenticateToken, (req, res) => {
  Warehouse.findAll((err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// Get warehouse by code
router.get('/:code', authenticateToken, (req, res) => {
  const { code } = req.params;
  Warehouse.findByCode(code, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Warehouse not found' });
    }
    
    res.json(results[0]);
  });
});

module.exports = router;