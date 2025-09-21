# LY Discounts - Development Setup

## Quick Start

### 1. Environment Setup
```bash
# Copy environment template
cp env.example .env

# Install dependencies
pnpm install
```

### 2. Start Development Servers

**Option A: Using the startup script (Recommended)**
```bash
# For Windows PowerShell
./scripts/start-dev.ps1

# For Unix/Linux/macOS
./scripts/start-dev.sh
```

**Option B: Manual startup**
```bash
# Start API server (Terminal 1)
cd apps/api
pnpm dev

# Start mobile app (Terminal 2)
cd apps/mobile
pnpm start
```

## Port Configuration

| Service | Port | URL |
|---------|------|-----|
| API Server | 3001 | http://localhost:3001 |
| Mobile App | 3000 | http://localhost:3000 |
| API Health Check | 3001 | http://localhost:3001/api/v1/health |

## Common Issues & Solutions

### ❌ "Directory listing on localhost:3000"
**Problem**: API server is not running or running on wrong port.

**Solution**:
1. Make sure API server is running on port 3001: `cd apps/api && pnpm dev`
2. Check the health endpoint: http://localhost:3001/api/v1/health
3. Mobile app should connect to port 3001 (already configured)

### ❌ "Cannot find name 'process'"
**Problem**: TypeScript error in mobile app.

**Solution**: Already fixed! The mobile app now uses `__DEV__` instead of `process.env`.

### ❌ "API connection failed"
**Problem**: Mobile app can't connect to API.

**Solution**:
1. Verify API is running: `curl http://localhost:3001/api/v1/health`
2. Check CORS configuration in API
3. Ensure mobile app is using correct port (3001)

## Development Workflow

1. **Start API server first**: `cd apps/api && pnpm dev`
2. **Verify API is healthy**: Visit http://localhost:3001/api/v1/health
3. **Start mobile app**: `cd apps/mobile && pnpm start`
4. **Test connection**: Mobile app should connect to API automatically

## Environment Variables

Key variables in `.env`:
- `API_PORT=3001` - API server port
- `DATABASE_URL` - PostgreSQL connection
- `JWT_SECRET` - Authentication secret

## Troubleshooting

### Check if services are running:
```bash
# Check API health
curl http://localhost:3001/api/v1/health

# Check if ports are in use
netstat -an | grep :3001
netstat -an | grep :3000
```

### Reset everything:
```bash
# Stop all processes
pkill -f "pnpm dev"

# Clean and restart
pnpm clean
pnpm install
./scripts/start-dev.sh
```

## Project Structure

```
ly-discounts/
├── apps/
│   ├── api/          # NestJS API server (port 3001)
│   └── mobile/       # React Native app (port 3000)
├── packages/         # Shared packages
├── scripts/          # Development scripts
└── .env             # Environment configuration
```

## Next Steps

1. Set up database: `pnpm db:push`
2. Seed data: `pnpm db:seed`
3. Enable API documentation: Uncomment Swagger in `apps/api/src/main.ts`
4. Configure external services in `.env`
