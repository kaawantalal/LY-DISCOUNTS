@echo off
echo Starting LY Discounts Services...
echo.

REM Navigate to project root
cd /d "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts"

echo Starting Web Admin on port 3002...
start "Web Admin" cmd /k "cd apps\web-admin && pnpm run dev"

echo Waiting 5 seconds...
timeout /t 5 /nobreak > nul

echo Starting Web Merchant on port 3003...
start "Web Merchant" cmd /k "cd apps\web-merchant && pnpm run dev"

echo Waiting 5 seconds...
timeout /t 5 /nobreak > nul

echo Starting Mobile App on port 19006...
start "Mobile App" cmd /k "cd apps\mobile && pnpm start"

echo.
echo Services are starting...
echo Web Admin:    http://localhost:3002
echo Web Merchant: http://localhost:3003  
echo Mobile App:   http://localhost:19006
echo.
echo Wait 30-60 seconds for services to fully load, then check the URLs above.
echo.
pause
