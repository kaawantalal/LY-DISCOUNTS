# 🚀 GET LY DISCOUNTS LOCALHOST WORKING - STEP BY STEP

Follow these exact steps to get your localhost working:

## ✅ STEP 1: Start Docker Desktop
1. Open Docker Desktop application
2. Wait for it to fully start (green icon in system tray)
3. Verify it's running: open PowerShell and run `docker --version`

## ✅ STEP 2: Navigate to Project
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts"
```

## ✅ STEP 3: Install Dependencies
```powershell
# Install pnpm if needed
npm install -g pnpm

# Install project dependencies
pnpm install
```

## ✅ STEP 4: Setup Environment
```powershell
# Copy environment file
copy local.env .env
```

## ✅ STEP 5: Start Infrastructure
```powershell
# Start only the basic Docker services
docker-compose -f docker-compose.yml up -d

# Wait 30 seconds for containers to be ready
# Then check they're running
docker ps
```

## ✅ STEP 6: Setup Database
```powershell
# Generate Prisma client  
pnpm run db:generate

# Create database schema
pnpm run db:push

# Seed with test data (optional, may have errors but that's OK)
pnpm run db:seed
```

## ✅ STEP 7: Start Services (4 Separate Terminal Windows)

### Terminal 1 - Start API:
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts"
pnpm run dev:api
```
**Wait for message:** "Nest application successfully started"

### Terminal 2 - Start Web Admin:
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts\apps\web-admin"  
pnpm run dev
```
**Wait for message:** "ready - started server on 0.0.0.0:3002"

### Terminal 3 - Start Web Merchant:
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts\apps\web-merchant"
pnpm run dev  
```
**Wait for message:** "ready - started server on 0.0.0.0:3003"

### Terminal 4 - Start Mobile App:
```powershell
cd "C:\Users\HP\OneDrive - South Mediterranean University\Desktop\ly discounts\apps\mobile"
pnpm start
```
**Wait for message:** "Metro waiting on exp://..."

## ✅ STEP 8: Access Your Services

Open these URLs in your browser:

| Service | URL | What You'll See |
|---------|-----|-----------------|
| **API Swagger Docs** | http://localhost:3001/api/docs | Interactive API documentation |
| **Web Admin Portal** | http://localhost:3002 | Admin login screen |
| **Web Merchant Portal** | http://localhost:3003 | Merchant login screen |
| **Mobile App (Expo)** | http://localhost:19006 | Expo DevTools with QR code |

## ✅ STEP 9: Test Login

For any service that asks for login:
- **Phone Number:** +218921234567
- **OTP Code:** 123456

## 🛠️ TROUBLESHOOTING

### If Docker fails:
- Make sure Docker Desktop is running
- Try: `docker-compose down` then `docker-compose up -d`

### If ports are busy:
```powershell
# Check what's using the port
netstat -ano | findstr :3001

# Kill the process (replace XXXX with actual PID)  
taskkill /PID XXXX /F
```

### If database errors:
```powershell
# Reset and recreate database
pnpm run db:push --force-reset
pnpm run db:seed
```

### If pnpm commands don't work:
```powershell
# Reinstall pnpm
npm install -g pnpm

# Clear cache
pnpm store prune
```

## 🎯 WHAT TO EXPECT

Once everything is running:

### API (localhost:3001)
- Swagger documentation with all endpoints
- Test authentication, offers, merchants, etc.
- Full NestJS backend with 15+ modules

### Web Admin (localhost:3002)
- Login screen for admin users
- Merchant management interface
- System analytics dashboard

### Web Merchant (localhost:3003) 
- Login screen for merchants
- Store and offer management
- QR code generation for redemptions

### Mobile App (localhost:19006)
- Expo development environment
- Scan QR code with Expo Go app on phone
- Or run in iOS/Android simulator

## 🎉 SUCCESS INDICATORS

You know it's working when:
- ✅ All 4 terminals show "ready" or "started" messages
- ✅ Browser opens all URLs without errors
- ✅ API docs load at localhost:3001/api/docs  
- ✅ Web portals show login screens
- ✅ Mobile app shows Expo DevTools

---

**Libya's Premier Discount Platform - Now Running Locally!** 🇱🇾
