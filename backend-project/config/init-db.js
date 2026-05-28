const mysql = require('mysql2/promise');
require('dotenv').config();

async function initializeDatabase() {
  // Validate env before attempting DB connection (prevents hard crash with missing env)
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    console.error('❌ Missing required DB environment variables. Please set DB_HOST, DB_USER, DB_NAME (and DB_PASSWORD if needed).');
    return;
  }

  // Create connection only after validation
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
  });


  // Log connection target (safe: no secrets)
  console.log(`DB connect target: host=${process.env.DB_HOST}, user=${process.env.DB_USER}, db=${process.env.DB_NAME}`);

  try {
    // Create database if it doesn't exist
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    console.log(`Database '${process.env.DB_NAME}' is ready`);

    // Use the database
    await connection.query(`USE ${process.env.DB_NAME}`);

    // Create users table
    const usersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await connection.query(usersTable);
    console.log('Users table is ready');

    // Create products table
    const productsTable = `
      CREATE TABLE IF NOT EXISTS products (
        productCode VARCHAR(50) PRIMARY KEY,
        productName VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        quantityInStock INT DEFAULT 0,
        unitPrice DECIMAL(10, 2) NOT NULL,
        supplierName VARCHAR(255) NOT NULL,
        dateReceived DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await connection.query(productsTable);
    console.log('Products table is ready');

    // Create warehouses table
    const warehousesTable = `
      CREATE TABLE IF NOT EXISTS warehouses (
        warehouseCode VARCHAR(50) PRIMARY KEY,
        warehouseName VARCHAR(255) NOT NULL,
        warehouseLocation TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    await connection.query(warehousesTable);
    console.log('Warehouses table is ready');

    // Create transactions table
    const transactionsTable = `
      CREATE TABLE IF NOT EXISTS transactions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        productCode VARCHAR(50) NOT NULL,
        warehouseCode VARCHAR(50) NOT NULL,
        transactionDate DATE NOT NULL,
        quantityMoved INT NOT NULL,
        transactionType ENUM('IN', 'OUT') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (productCode) REFERENCES products(productCode) ON DELETE CASCADE,
        FOREIGN KEY (warehouseCode) REFERENCES warehouses(warehouseCode) ON DELETE CASCADE
      )
    `;
    await connection.query(transactionsTable);
    console.log('Transactions table is ready');

    console.log('✅ Database initialization completed successfully!');
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
  } finally {
    await connection.end();
  }
}

// Run initialization
initializeDatabase();

module.exports = initializeDatabase;