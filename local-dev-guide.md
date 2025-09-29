# 🚀 LY Discounts - Local Development Guide

## Quick Start

### 1. Prerequisites
- **Node.js 18+**
- **Python 3.8+** 
- **Docker & Docker Compose**
- **pnpm** (will be auto-installed)

### 2. One-Command Setup
```bash
python start-local.py
```

### 3. Manual Setup (Alternative)
```bash
# Install Python dependencies
pip install -r requirements.txt

# Run setup script
python quick-setup.py

# Start all services
python local-deployment-orchestrator.py
```

## 🌐 Service URLs

Once everything is running, you can access:

| Service | URL | Description |
|---------|-----|-------------|
| 📱 **Mobile App** | http://localhost:19006 | Expo development server |
| 👨‍💼 **Web Admin** | http://localhost:3002 | Admin portal |
| 🏪 **Web Merchant** | http://localhost:3003 | Merchant portal |
| 🔧 **API Docs** | http://localhost:3001/api/docs | Swagger API documentation |
| 🔍 **OpenSearch** | http://localhost:9200 | Search engine |
| 💾 **MinIO Console** | http://localhost:9001 | Local S3 storage |

## 🎯 Test Data

The system comes pre-seeded with:

### Test Users
- **Admin User**: `+218911234567` (OTP: `123456`)
- **Regular User**: `+218921234567` (OTP: `123456`)  
- **Merchant User**: `+218931234567` (OTP: `123456`)

### Test Merchants
- **Tech Store Libya** - Electronics & gadgets
- **Café Medina** - Coffee & food
- **Al Rashid Pharmacy** - Healthcare

### Test Offers
- **30% off smartphones** - Tech Store Libya
- **Buy 1 Get 1 Coffee** - Café Medina
- **Free delivery over 50 LYD** - Al Rashid Pharmacy

## 📱 Mobile App Features

### Core Features Available:
- 🗺️ **Location-based discovery** - Find offers near you
- 🔍 **Smart search** - Filter by category, merchant
- ❤️ **Favorites** - Save and follow merchants
- 📱 **QR Redemption** - Scan to redeem offers
- 🛒 **Shopping cart** - Add multiple offers
- 👤 **User profile** - Manage account settings

### Demo Flow:
1. Open mobile app at `http://localhost:19006`
2. Enter phone: `+218921234567`
3. Enter OTP: `123456`  
4. Browse offers on Home screen
5. Tap offer to view details
6. Add to cart or redeem directly

## 🏪 Merchant Portal Features

### Available Features:
- 📊 **Dashboard** - Sales analytics & metrics
- 🏪 **Store Management** - Locations, hours, photos
- 🎯 **Offer Creation** - Create different offer types
- 📱 **QR Scanner** - Validate redemptions
- 👥 **Customer Insights** - Demographics & behavior

### Demo Flow:
1. Open merchant portal at `http://localhost:3003`
2. Login with merchant account
3. Create new offer
4. View analytics dashboard
5. Use QR scanner for redemptions

## 👨‍💼 Admin Portal Features  

### Available Features:
- 🏢 **Merchant Management** - Approve/suspend merchants
- 📊 **System Analytics** - Platform-wide metrics  
- 🗂️ **Category Management** - Create/edit categories
- 👥 **User Management** - View user activity
- 📋 **Content Moderation** - Review offers

### Demo Flow:
1. Open admin portal at `http://localhost:3002`
2. Login with admin account
3. Review pending merchants
4. Manage offer categories
5. View system analytics

## 🔧 Development

### File Structure
```
ly-discounts/
├── apps/
│   ├── api/          # NestJS API backend
│   ├── mobile/       # React Native app  
│   ├── web-admin/    # Next.js admin portal
│   └── web-merchant/ # Next.js merchant portal
├── packages/
│   ├── schema/       # Database schema
│   ├── shared/       # Shared utilities
│   └── api-client/   # API client library
└── local-deployment-orchestrator.py
```

### Making Changes

#### API Changes:
1. Edit files in `apps/api/src/`
2. API automatically reloads
3. View changes at http://localhost:3001/api/docs

#### Mobile Changes:
1. Edit files in `apps/mobile/src/`
2. See changes instantly with hot reload
3. Scan QR code from Expo DevTools

#### Web Portal Changes:
1. Edit files in `apps/web-admin/src/` or `apps/web-merchant/src/`
2. Next.js hot reload shows changes immediately

### Database Management

#### View Data:
```bash
# Connect to PostgreSQL
docker exec -it ly_discounts_db psql -U ly -d ly_discounts

# Common queries
SELECT * FROM users LIMIT 10;
SELECT * FROM merchants LIMIT 10;  
SELECT * FROM offers LIMIT 10;
```

#### Reset Database:
```bash
pnpm run db:push --force-reset
pnpm run db:seed
```

## 🐛 Troubleshooting

### Services Won't Start
```bash
# Check Docker containers
docker-compose ps

# Restart infrastructure  
docker-compose down
docker-compose up -d

# Check logs
docker-compose logs
```

### Port Conflicts
If you get port conflicts, edit the ports in:
- `docker-compose.override.yml` (for Docker services)
- `local.env` (for application services)

### Permission Issues (macOS/Linux)
```bash
# Make scripts executable
chmod +x *.py
chmod +x local-deployment-orchestrator.py
```

### Module Import Errors
```bash
# Reinstall Python dependencies
pip install -r requirements.txt

# Reinstall Node dependencies
pnpm install
```

## 📚 API Documentation

Full API documentation is available at http://localhost:3001/api/docs

### Key Endpoints:
- `POST /api/v1/auth/send-otp` - Send OTP
- `POST /api/v1/auth/verify-otp` - Login  
- `GET /api/v1/offers` - List offers
- `POST /api/v1/redemptions` - Create redemption
- `GET /api/v1/merchants` - List merchants

### Authentication:
All endpoints require JWT token in Authorization header:
```
Authorization: Bearer <jwt_token>
```

## 🎨 UI Components

Shared components are in `packages/ui/src/`:
- Form elements
- Buttons and inputs  
- Cards and layouts
- Navigation components

## 🌍 Localization

The app supports Arabic (RTL) and English:
- Language files in `packages/i18n/`
- RTL utilities in `packages/shared/src/rtl.ts`
- Test language switching in mobile app

## 📊 Analytics

Local analytics data is stored in:
- PostgreSQL for transactional data
- OpenSearch for search analytics
- Dashboard views in admin portal

## 🔐 Security Features

Local development includes:
- JWT authentication
- Rate limiting
- Input validation
- CORS configuration
- Mock external services

## 🚀 Deployment

For production deployment, see:
- `infra/terraform/` - Infrastructure as Code
- `infra/k8s/` - Kubernetes manifests  
- `infra/github/` - CI/CD workflows

---

**Happy Coding! 🇱🇾**
