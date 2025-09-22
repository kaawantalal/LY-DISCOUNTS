# 🚀 QUICK START - Get Your App Running in 2 Minutes

## Step 1: Install Dependencies
```bash
# In the root directory
pnpm install
```

## Step 2: Start the Simple API Server
```bash
# Install express and cors for the simple server
npm install express cors

# Start the simple API server
node simple-api-server.js
```

## Step 3: Test the API
Open your browser and go to:
- **Health Check**: http://localhost:3001/api/v1/health
- **API Root**: http://localhost:3001

You should see JSON responses instead of directory listings!

## Step 4: Start Your Mobile App
```bash
# In a new terminal
cd apps/mobile
pnpm start
```

## ✅ What This Fixes

1. **No more directory listing on localhost:3000** - Python servers are stopped
2. **API server running on port 3001** - Simple Express server with mock data
3. **Mobile app connects to correct port** - Already configured to use port 3001
4. **Health check endpoint** - Easy way to verify API is working

## 🔧 If You Want the Full NestJS API Later

After the simple server is working, you can fix the NestJS API:

```bash
# Install missing dependencies
pnpm install

# Try starting the full API
cd apps/api
pnpm dev
```

## 🆘 Troubleshooting

**If you still see directory listing:**
```bash
# Kill any Python processes
taskkill /f /im python.exe

# Check what's running on ports
netstat -an | findstr ":300"
```

**If API doesn't start:**
```bash
# Check if port 3001 is free
netstat -an | findstr ":3001"

# If something is using it, kill it or use a different port
```

## 📱 Your Mobile App Should Now Work!

The mobile app is already configured to connect to `localhost:3001`, so once the simple API server is running, your mobile app should be able to fetch data successfully.
