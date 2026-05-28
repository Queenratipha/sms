-- Create database
CREATE DATABASE IF NOT EXISTS SMS;
USE SMS;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    productCode VARCHAR(20) PRIMARY KEY,
    productName VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    quantityInStock INT DEFAULT 0,
    unitPrice DECIMAL(10, 2) NOT NULL,
    supplierName VARCHAR(100) NOT NULL,
    dateReceived DATE
);

-- Create warehouses table
CREATE TABLE IF NOT EXISTS warehouses (
    warehouseCode VARCHAR(20) PRIMARY KEY,
    warehouseName VARCHAR(100) NOT NULL,
    warehouseLocation VARCHAR(200) NOT NULL
);

-- Create stock_transactions table
CREATE TABLE IF NOT EXISTS stock_transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    productCode VARCHAR(20) NOT NULL,
    warehouseCode VARCHAR(20) NOT NULL,
    transactionDate DATE NOT NULL,
    quantityMoved INT NOT NULL,
    transactionType ENUM('IN', 'OUT') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (productCode) REFERENCES products(productCode) ON DELETE CASCADE,
    FOREIGN KEY (warehouseCode) REFERENCES warehouses(warehouseCode) ON DELETE CASCADE
);

-- Insert default admin user (password: admin123)
INSERT INTO users (username, password) VALUES 
('admin', '$2a$10$YourHashedPasswordHere');

-- Sample data for testing (optional)
INSERT INTO products (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived) VALUES
('PROD001', 'Laptop Dell XPS 15', 'Electronics', 50, 1200.00, 'Dell Supplier', '2026-01-15'),
('PROD002', 'Office Chair Ergonomic', 'Furniture', 100, 250.00, 'Office Furniture Co', '2026-01-20'),
('PROD003', 'Printer HP LaserJet', 'Electronics', 30, 350.00, 'HP Distributor', '2026-02-01');

INSERT INTO warehouses (warehouseCode, warehouseName, warehouseLocation) VALUES
('WH001', 'Main Warehouse', 'Kigali City Center'),
('WH002', 'Distribution Center', 'Kigali Industrial Area');