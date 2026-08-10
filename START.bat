@echo off
title OTABEK Portfolio
cd /d "%~dp0"

echo ==========================================
echo        OTABEK PORTFOLIO - START
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js topilmadi.
  echo Node.js 18.17+ yoki 20+ o'rnating va qayta urinib ko'ring.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Paketlar o'rnatilmoqda...
  call npm install
  if errorlevel 1 (
    echo.
    echo npm install xato bilan tugadi.
    pause
    exit /b 1
  )
)

echo.
echo Sayt ishga tushmoqda...
start "" http://localhost:3000
call npm run dev
pause
