@echo off
echo ========================================
echo StockHub Stock Management System
echo Starting Application...
echo ========================================
echo.

echo [1/3] Starting Backend Server...
cd backend-project
start cmd /k "title StockHub Backend && echo Starting backend server... && npm start"
cd ..

echo [2/3] Starting Frontend Server...
cd frontend-project
start cmd /k "title StockHub Frontend && echo Starting frontend server... && npm run dev"
cd ..

echo [3/3] Opening Application in Browser...
timeout /t 5 /nobreak >nul
start http://localhost:3000

echo.
echo ========================================
echo Application Started Successfully!
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
echo ========================================
pause >nul