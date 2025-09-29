@echo off
echo ============================================================
echo     LY DISCOUNTS - LOCALHOST STARTUP
echo     Libya's Premier Discount Platform
echo ============================================================

REM Set the project directory
set PROJECT_DIR=C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts

echo Navigating to project directory...
cd /d "%PROJECT_DIR%"

echo Current directory: %CD%
echo.

echo Checking if we're in the right place...
if not exist "package.json" (
    echo ERROR: package.json not found in current directory!
    echo Current directory: %CD%
    echo Expected directory: %PROJECT_DIR%
    pause
    exit /b 1
)

echo ✓ Found package.json - we're in the right place!
echo.

echo Starting services in separate windows...
echo.

echo 1/3 Starting Web Admin Portal (port 3002)...
start "LY Discounts - Web Admin" cmd /k "cd /d \"%PROJECT_DIR%\apps\web-admin\" && echo Starting Web Admin... && pnpm run dev"

echo Waiting 3 seconds...
timeout /t 3 /nobreak > nul

echo 2/3 Starting Web Merchant Portal (port 3003)...  
start "LY Discounts - Web Merchant" cmd /k "cd /d \"%PROJECT_DIR%\apps\web-merchant\" && echo Starting Web Merchant... && pnpm run dev"

echo Waiting 3 seconds...
timeout /t 3 /nobreak > nul

echo 3/3 Starting Mobile App (port 19006)...
start "LY Discounts - Mobile App" cmd /k "cd /d \"%PROJECT_DIR%\apps\mobile\" && echo Starting Mobile App... && pnpm start"

echo.
echo ============================================================
echo SERVICES STARTING...
echo ============================================================
echo.
echo You should see 3 new command windows opening.
echo Wait 30-60 seconds for services to fully load.
echo.
echo Then open these URLs in your browser:
echo.
echo   Web Admin Portal:    http://localhost:3002
echo   Web Merchant Portal: http://localhost:3003  
echo   Mobile App (Expo):   http://localhost:19006
echo.
echo Test Login for any service:
echo   Phone: +218921234567
echo   OTP:   123456
echo.
echo ============================================================

REM Wait a bit then open browser tabs
echo Opening browser tabs in 10 seconds...
timeout /t 10 /nobreak > nul

start http://localhost:3002
timeout /t 2 /nobreak > nul
start http://localhost:3003  
timeout /t 2 /nobreak > nul
start http://localhost:19006

echo.
echo Browser tabs opened!
echo Wait for the services to fully load before testing.
echo.
pause
