# 🚀 LY Discounts - Manual Setup Guide

Follow these steps to get your localhost working:

## Step 1: Install Dependencies

```powershell
# Navigate to project directory
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts"

# Install project dependencies
npm install -g pnpm
pnpm install
```

## Step 2: Setup Environment

```powershell
# Copy environment file
copy local.env .env
```

## Step 3: Start Infrastructure

```powershell
# Start Docker containers
docker-compose up -d

# Wait 30 seconds for containers to start
timeout /t 30

# Check if containers are running
docker-compose ps
```

## Step 4: Setup Database

```powershell
# Generate Prisma client
pnpm run db:generate

# Create database schema
pnpm run db:push

# Seed with test data
pnpm run db:seed
```

## Step 5: Start Services (Open 4 separate terminals)

### Terminal 1 - API Server:
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts"
pnpm run dev:api
```

### Terminal 2 - Web Admin:
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts\apps\web-admin"
pnpm run dev
```

### Terminal 3 - Web Merchant:
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts\apps\web-merchant"
pnpm run dev
```

### Terminal 4 - Mobile App:
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts\apps\mobile"
pnpm start
```

## Step 6: Access Services

- **API Documentation**: http://localhost:3001/api/docs
- **Web Admin**: http://localhost:3002
- **Web Merchant**: http://localhost:3003
- **Mobile App**: http://localhost:19006

## Test Login Credentials

For any service:
- **Phone**: +218921234567
- **OTP**: 123456

## Troubleshooting

### If ports are busy:
```powershell
# Check what's using the ports
netstat -ano | findstr :3001
netstat -ano | findstr :3002
netstat -ano | findstr :3003

# Kill processes if needed
taskkill /PID [PID_NUMBER] /F
```

### If Docker fails:
```powershell
# Restart Docker Desktop
# Then run:
docker-compose down
docker-compose up -d
```

### If database errors:
```powershell
# Reset database
pnpm run db:push --force-reset
pnpm run db:seed
```
