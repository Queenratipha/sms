# StockHub SMS - Setup Guide

## Quick Start Guide

Follow these steps to get your Stock Management System up and running.

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MySQL Server** - [Download](https://dev.mysql.com/downloads/mysql/)
3. **Git** (optional, for version control) - [Download](https://git-scm.com/)

## Step-by-Step Installation

### 1. Database Setup

First, set up your MySQL database:

```bash
# Option A: Using MySQL Command Line
mysql -u root -p < backend-project/database/init.sql

# Option B: Using MySQL Workbench or phpMyAdmin
# 1. Open your MySQL client
# 2. Create a new database named 'SMS'
# 3. Run the SQL script from backend-project/database/init.sql
```

**Important**: Update the `.env` file in `backend-project` with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=SMS
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend-project

# Install dependencies
npm install

# Start the backend server
npm start

# The server should start on http://localhost:5000
# You should see: "Server is running on port 5000" and "Connected to MySQL database"
```

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend-project

# Install dependencies
npm install

# Start the development server
npm run dev

# The frontend should start on http://localhost:3000
```

### 4. Access the Application

1. Open your web browser
2. Go to: `http://localhost:3000`
3. You should see the login page

### 5. Create Your First Account

1. Click "Register here" on the login page
2. Fill in your username and password
3. Click "Register"
4. You'll be redirected to the login page
5. Login with your new credentials

## Testing the Application

### Test Data

The system comes with sample data pre-loaded:

**Products:**
- PROD001: Laptop Dell XPS 15
- PROD002: Office Chair Ergonomic
- PROD003: Printer HP LaserJet

**Warehouses:**
- WH001: Main Warehouse (Kigali City Center)
- WH002: Distribution Center (Kigali Industrial Area)

### Testing Workflow

1. **View Products**: Navigate to Products page to see sample products
2. **View Warehouses**: Navigate to Warehouses page to see sample warehouses
3. **Add Transaction**: 
   - Go to Transactions page
   - Select a product and warehouse
   - Choose transaction type (IN or OUT)
   - Enter quantity
   - Click "Add Transaction"
4. **View Reports**: 
   - Go to Reports page
   - Click through different report tabs
   - See real-time stock calculations

## Common Issues & Solutions

### Issue: "Cannot connect to database"

**Solution:**
1. Ensure MySQL server is running
2. Check your database credentials in `.env` file
3. Verify the SMS database exists

### Issue: "Port 5000 already in use"

**Solution:**
1. Change the PORT in `backend-project/.env` file
2. Update the API URL in frontend components if needed

### Issue: "Port 3000 already in use"

**Solution:**
1. Change the port in `frontend-project/vite.config.js`
2. Or kill the process using port 3000

### Issue: "Module not found" errors

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: CORS errors

**Solution:**
1. Ensure backend is running on port 5000
2. Check CORS configuration in `backend-project/index.js`
3. Verify API URLs in frontend components point to correct backend URL

## Verification Checklist

- [ ] MySQL server is running
- [ ] SMS database is created
- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors
- [ ] Can access login page at http://localhost:3000
- [ ] Can register a new account
- [ ] Can login successfully
- [ ] Can view products list
- [ ] Can view warehouses list
- [ ] Can add a transaction
- [ ] Can view reports

## Next Steps

Once your application is running:

1. **Add Your Products**: Go to Products page and add your inventory
2. **Add Your Warehouses**: Go to Warehouses page and add storage locations
3. **Record Transactions**: Track stock movements daily
4. **Generate Reports**: Use Reports page for insights

## Maintenance

### Starting the Application

```bash
# Terminal 1 - Backend
cd backend-project
npm start

# Terminal 2 - Frontend
cd frontend-project
npm run dev
```

### Stopping the Application

Press `Ctrl + C` in both terminal windows.

### Updating the Application

```bash
# Pull latest changes (if using git)
git pull origin main

# Reinstall dependencies
cd backend-project && npm install
cd ../frontend-project && npm install

# Restart servers
```

## Support Resources

- **Documentation**: See README.md for detailed documentation
- **API Reference**: Check backend-project/routes/ for API endpoints
- **Database Schema**: See backend-project/database/init.sql

## Contact

For technical support or questions about this implementation, please refer to your course materials or contact your instructor.

---

**Good luck with your Stock Management System!**

*Developed for National Exam 2026 - StockHub Ltd Project*