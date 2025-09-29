@echo off
title LY Discounts Startup

echo ============================================================
echo     LY DISCOUNTS - SIMPLE LOCALHOST STARTUP
echo ============================================================

cd /d "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts"

if not exist package.json (
    echo ERROR: Not in correct directory!
    pause
    exit
)

echo Starting Web Admin...
start "Web Admin (3002)" cmd /k "cd /d \"%cd%\apps\web-admin\" && pnpm run dev"

ping 127.0.0.1 -n 4 > nul

echo Starting Web Merchant...
start "Web Merchant (3003)" cmd /k "cd /d \"%cd%\apps\web-merchant\" && pnpm run dev"

ping 127.0.0.1 -n 4 > nul

echo Starting Mobile App...
start "Mobile App (19006)" cmd /k "cd /d \"%cd%\apps\mobile\" && pnpm start"

echo.
echo ============================================================
echo SERVICES ARE STARTING...
echo ============================================================
echo.
echo 3 new windows should have opened. Wait 1-2 minutes, then visit:
echo.
echo   http://localhost:3002  (Web Admin)
echo   http://localhost:3003  (Web Merchant)  
echo   http://localhost:19006 (Mobile App)
echo.

ping 127.0.0.1 -n 16 > nul

echo Opening browser windows...
start http://localhost:3002
start http://localhost:3003
start http://localhost:19006

echo.
echo Browser windows opened! 
echo If you see "connection refused", wait a bit longer for services to load.
echo.
pause
