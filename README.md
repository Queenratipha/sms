# StockHub Stock Management System (SMS)

A comprehensive web-based stock management system for StockHub Ltd, developed using Node.js, React.js, and MySQL.

## Project Overview

StockHub Ltd is a wholesale and retail product distribution company in Kigali City, Rwanda. This system digitizes their manual, paper-based inventory management process, enabling efficient stock tracking, warehouse management, and report generation.

## Features

- **User Authentication**: Secure login/registration with JWT tokens
- **Product Management**: Add, view, and manage product inventory
- **Warehouse Management**: Track multiple warehouse locations
- **Stock Transactions**: Record stock in/out movements with full CRUD operations
- **Comprehensive Reports**: Daily, weekly, and monthly reports
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Stock Tracking**: Current stock levels with automatic calculations

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Project Structure

```
national_exam_2026/
├── backend-project/
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Warehouse.js
│   │   └── StockTransaction.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── warehouses.js
│   │   ├── transactions.js
│   │   └── reports.js
│   ├── database/
│   │   └── init.sql
│   ├── .env
│   ├── index.js
│   └── package.json
├── frontend-project/
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Warehouses.jsx
│   │   │   ├── Transactions.jsx
│   │   │   └── Reports.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
└── README.md
```

## Database Schema

### Tables

1. **users** - System users
   - id (PK), username, password, created_at

2. **products** - Product catalog
   - productCode (PK), productName, category, quantityInStock, unitPrice, supplierName, dateReceived

3. **warehouses** - Warehouse locations
   - warehouseCode (PK), warehouseName, warehouseLocation

4. **stock_transactions** - Stock movements
   - id (PK), productCode (FK), warehouseCode (FK), transactionDate, quantityMoved, transactionType (IN/OUT), created_at

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Step 1: Database Setup

1. Start your MySQL server
2. Run the database initialization script:

```bash
# Option 1: Using MySQL CLI
mysql -u root -p < backend-project/database/init.sql

# Option 2: Manual setup
# - Open MySQL client
# - Run the SQL commands from backend-project/database/init.sql
```

### Step 2: Backend Setup

```bash
cd backend-project

# Install dependencies
npm install

# Configure environment variables
# Edit .env file with your MySQL credentials:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=SMS

# Start the server
npm start
# Server runs on http://localhost:5000
```

### Step 3: Frontend Setup

```bash
cd frontend-project

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend runs on http://localhost:3000
```

### Step 4: Access the Application

1. Open browser and go to http://localhost:3000
2. Register a new account or login with existing credentials
3. Start managing your inventory!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Products
- `POST /api/products` - Create product
- `GET /api/products` - Get all products
- `GET /api/products/:code` - Get product by code

### Warehouses
- `POST /api/warehouses` - Create warehouse
- `GET /api/warehouses` - Get all warehouses
- `GET /api/warehouses/:code` - Get warehouse by code

### Transactions
- `POST /api/transactions` - Create transaction
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get transaction by ID
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Reports
- `GET /api/reports/available-stock` - Available stock report
- `GET /api/reports/stock-in` - Stock in report
- `GET /api/reports/stock-out` - Stock out report
- `GET /api/reports/daily` - Daily transactions report
- `GET /api/reports/weekly` - Weekly transactions report
- `GET /api/reports/monthly` - Monthly transactions report

## Usage Guide

### 1. Getting Started
- Register a new account on the login page
- Login with your credentials

### 2. Adding Products
- Navigate to Products page
- Fill in the product form (Code, Name, Category, Price, Supplier)
- Click "Add Product"

### 3. Adding Warehouses
- Navigate to Warehouses page
- Fill in warehouse details (Code, Name, Location)
- Click "Add Warehouse"

### 4. Recording Transactions
- Navigate to Transactions page
- Select product and warehouse
- Enter quantity and transaction type (IN/OUT)
- Click "Add Transaction"

### 5. Viewing Reports
- Navigate to Reports page
- Select report type from tabs
- View comprehensive inventory analytics

## Default Test Data

The system includes sample data for testing:
- **Products**: Laptops, Office Chairs, Printers
- **Warehouses**: Main Warehouse (Kigali City Center), Distribution Center (Industrial Area)

## Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected API routes
- CORS configuration
- Input validation

## Development

### Backend Development
```bash
cd backend-project
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend-project
npm run dev  # Hot module replacement
```

## Building for Production

### Backend
```bash
cd backend-project
npm start  # Production mode
```

### Frontend
```bash
cd frontend-project
npm run build  # Creates optimized build in dist/
npm run preview  # Preview production build
```

## Troubleshooting

### Database Connection Issues
- Verify MySQL server is running
- Check database credentials in .env file
- Ensure SMS database exists

### Port Already in Use
- Backend: Change PORT in .env file
- Frontend: Change port in vite.config.js

### CORS Errors
- Ensure backend CORS configuration allows frontend origin
- Check API URLs in frontend components

## Support

For issues or questions:
- Check the documentation
- Review error logs in browser console and terminal
- Verify all dependencies are installed

## License

This project is created for educational purposes as part of the National Exam 2026 practical assessment.

## Credits

Developed by: [Your Name]
Institution: National Exam 2026
Date: 2026

---

**StockHub Ltd - Kigali City, Rwanda**
*Efficient Inventory Management Solutions*