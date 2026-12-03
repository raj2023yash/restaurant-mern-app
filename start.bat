@echo off
title What's Fare Fair - Restaurant MERN Application Launcher
echo ==========================================================
echo   What's Fare Fair - Restaurant Food Ordering MERN Stack
echo ==========================================================
echo Starting Express Backend (Port 5000)...
start "Restaurant Backend" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak >nul

echo Starting Vite React Frontend (Port 3000)...
start "Restaurant Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo Application started!
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo ==========================================================
pause
