@echo off
echo ============================================================
echo     LY DISCOUNTS - STEP BY STEP SETUP
echo     Libya's Premier Discount Platform
echo ============================================================

echo.
echo Step 1: Installing dependencies...
call npm install -g pnpm
call pnpm install

echo.
echo Step 2: Setting up environment...
if not exist .env (
    if exist local.env (
        copy local.env .env
        echo Environment file created from local.env
    ) else (
        echo DATABASE_URL="postgresql://ly:ly@localhost:5432/ly_discounts" > .env
        echo REDIS_URL="redis://localhost:6379" >> .env
        echo JWT_SECRET="ly-discounts-local-dev-secret-key-32-chars-minimum" >> .env
        echo JWT_REFRESH_SECRET="ly-discounts-local-refresh-secret-key-32-chars" >> .env
        echo API_PORT=3001 >> .env
        echo NODE_ENV="development" >> .env
        echo Basic environment file created
    )
) else (
    echo Environment file already exists
)

echo.
echo Step 3: Starting Docker containers...
docker-compose up -d

echo.
echo Waiting for containers to start...
timeout /t 10 /nobreak > nul

echo.
echo Step 4: Setting up database...
call pnpm run db:generate
call pnpm run db:push
call pnpm run db:seed

echo.
echo ============================================================
echo SETUP COMPLETE! 
echo ============================================================
echo.
echo Now open 4 separate terminals and run these commands:
echo.
echo Terminal 1 (API):        pnpm run dev:api
echo Terminal 2 (Web Admin):  cd apps\web-admin ^& pnpm run dev  
echo Terminal 3 (Merchant):   cd apps\web-merchant ^& pnpm run dev
echo Terminal 4 (Mobile):     cd apps\mobile ^& pnpm start
echo.
echo Then access:
echo - API Docs:     http://localhost:3001/api/docs
echo - Web Admin:    http://localhost:3002
echo - Web Merchant: http://localhost:3003  
echo - Mobile App:   http://localhost:19006
echo.
echo Test Login - Phone: +218921234567, OTP: 123456
echo ============================================================

pause
