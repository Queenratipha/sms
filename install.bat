@echo off
echo ========================================
echo StockHub Stock Management System
echo Installation Script
echo ========================================
echo.

echo This script will install all dependencies for the Stock Management System.
echo.
echo Prerequisites:
echo - Node.js installed
echo - MySQL Server installed and running
echo.
echo Please ensure MySQL is running before proceeding.
echo.
pause

echo.
echo [1/4] Installing Backend Dependencies...
cd backend-project
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
cd ..
echo Backend dependencies installed successfully!

echo.
echo [2/4] Installing Frontend Dependencies...
cd frontend-project
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
cd ..
echo Frontend dependencies installed successfully!

echo.
echo [3/4] Database Setup Required
echo.
echo Please set up your MySQL database:
echo 1. Open MySQL client or phpMyAdmin
echo 2. Run the SQL script: backend-project/database/init.sql
echo 3. Update backend-project/.env with your MySQL credentials
echo.
echo Database credentials to configure in .env:
echo - DB_HOST=localhost
echo - DB_USER=root
echo - DB_PASSWORD=your_password
echo - DB_NAME=SMS
echo.
pause

echo.
echo [4/4] Installation Complete!
echo.
echo Next Steps:
echo 1. Set up MySQL database (if not done already)
echo 2. Update .env file with your MySQL credentials
echo 3. Run start.bat to launch the application
echo.
echo For detailed instructions, see SETUP_GUIDE.md
echo.
echo ========================================
echo Installation completed successfully!
echo ========================================
pause