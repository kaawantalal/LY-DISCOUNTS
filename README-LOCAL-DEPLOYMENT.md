# 🚀 LY Discounts - Complete Local Deployment

## 🎯 One-Command Deployment

```bash
python run.py
```

This single command will:
- ✅ Install all dependencies
- ✅ Start Docker containers (PostgreSQL, Redis, OpenSearch, MinIO)
- ✅ Initialize database with schema and seed data
- ✅ Launch all applications (API, Web Admin, Web Merchant, Mobile)
- ✅ Open browser tabs to all services
- ✅ Display real-time status dashboard

## 📋 What Gets Deployed

### 🔧 Backend Services
| Service | Port | URL | Description |
|---------|------|-----|-------------|
| **API** | 3001 | http://localhost:3001 | NestJS REST API |
| **Swagger** | 3001 | http://localhost:3001/api/docs | API Documentation |
| **PostgreSQL** | 5432 | `postgresql://ly:ly@localhost:5432/ly_discounts` | Main database |
| **Redis** | 6379 | `redis://localhost:6379` | Caching & queues |
| **OpenSearch** | 9200 | http://localhost:9200 | Search engine |
| **MinIO** | 9000/9001 | http://localhost:9001 | Local S3 storage |

### 🌐 Frontend Applications  
| Application | Port | URL | Description |
|-------------|------|-----|-------------|
| **Web Admin** | 3002 | http://localhost:3002 | Admin management portal |
| **Web Merchant** | 3003 | http://localhost:3003 | Merchant dashboard |
| **Mobile App** | 19006 | http://localhost:19006 | React Native/Expo dev server |

## 🎮 Demo Features Available

### 📱 Mobile App (http://localhost:19006)
- **Location-based offers** - Find deals near you
- **Smart search & filters** - Browse by category/merchant  
- **QR code redemption** - Scan to redeem offers
- **Shopping cart** - Add multiple items
- **User favorites** - Save preferred merchants
- **Arabic/English** - Full RTL support

### 🏪 Merchant Portal (http://localhost:3003)
- **Dashboard analytics** - Sales metrics & insights
- **Store management** - Locations, hours, photos
- **Offer creation** - Create discounts & campaigns
- **QR code scanner** - Validate redemptions
- **Customer insights** - Demographics & behavior

### 👨‍💼 Admin Portal (http://localhost:3002)
- **Merchant approval** - Review & approve businesses
- **System analytics** - Platform-wide metrics
- **Category management** - Organize offer types
- **User management** - View customer activity
- **Content moderation** - Review offers & disputes

### 🔧 API Features (http://localhost:3001/api/docs)
- **15+ modules** - Authentication, offers, payments, etc.
- **Swagger docs** - Interactive API testing
- **JWT authentication** - Secure API access
- **Real-time features** - WebSocket support
- **Geospatial queries** - Location-based search

## 🎭 Test Data Included

### 👥 Test Users (Phone + OTP)
```
Admin:     +218911234567 (OTP: 123456)
User:      +218921234567 (OTP: 123456)  
Merchant:  +218931234567 (OTP: 123456)
```

### 🏪 Test Merchants
- **Tech Store Libya** - Electronics in Tripoli
- **Café Medina** - Coffee shop in Benghazi
- **Al Rashid Pharmacy** - Healthcare in Misrata

### 🎯 Test Offers
- **30% off smartphones** - Tech Store (Valid 7 days)
- **Buy 1 Get 1 Coffee** - Café Medina (Happy hour)
- **Free delivery >50 LYD** - Pharmacy (Always active)

## 🔄 Development Workflow

### Making Changes
1. **API**: Edit `apps/api/src/*` - Auto-reload enabled
2. **Mobile**: Edit `apps/mobile/src/*` - Hot reload via Expo
3. **Web**: Edit `apps/web-*/src/*` - Next.js hot reload

### Database Operations
```bash
# View data
docker exec -it ly_discounts_db psql -U ly -d ly_discounts

# Reset database  
pnpm run db:push --force-reset
pnpm run db:seed

# Generate Prisma client
pnpm run db:generate
```

### Service Management
The Python orchestrator provides:
- ✅ **Real-time status** - Live dashboard
- ✅ **Health monitoring** - Service availability  
- ✅ **Log aggregation** - Error tracking
- ✅ **Auto-restart** - Failed service recovery
- ✅ **Clean shutdown** - Ctrl+C to stop all

## 🐛 Troubleshooting

### Services Won't Start
```bash
# Check Docker status
docker-compose ps
docker-compose logs

# Restart infrastructure
docker-compose down && docker-compose up -d

# Check ports
netstat -tulpn | grep -E ':(3001|3002|3003|5432|6379|9200)'
```

### Permission Issues  
```bash
# Make scripts executable (macOS/Linux)
chmod +x *.py

# Windows: Run as Administrator if needed
```

### Port Conflicts
Edit ports in:
- `docker-compose.override.yml` (Docker services)
- `local.env` (Application services)

## 🌟 Advanced Features

### Mock Services
All external services are mocked for local development:
- ✅ **SMS/OTP** - Automatic approval
- ✅ **Email** - Console logging  
- ✅ **Push notifications** - Local display
- ✅ **Payments** - Simulated Stripe
- ✅ **Delivery** - Mock fulfillment

### Analytics & Monitoring
- **PostgreSQL** - Transactional data
- **OpenSearch** - Search analytics  
- **Redis** - Session & cache metrics
- **Custom dashboards** - Real-time insights

### Geospatial Features
- **PostGIS** - Location-based queries
- **Mapbox integration** - Interactive maps
- **Radius search** - Find offers nearby
- **Store locator** - Merchant discovery

## 🎯 Production Differences

This local setup mimics production with:
- ✅ **Same database schema** - PostgreSQL + PostGIS
- ✅ **Same API endpoints** - Full NestJS backend
- ✅ **Same frontend code** - React Native + Next.js
- ✅ **Same authentication** - JWT + OTP flow
- ✅ **Same business logic** - Offers, redemptions, orders

Only external integrations are mocked for local development.

---

## 🚀 Get Started Now!

```bash
# Clone and run
python run.py
```

**That's it!** Your complete LY Discounts marketplace will be running locally with all features enabled.

**Made with ❤️ for Libya** 🇱🇾
