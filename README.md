# 🛍️ LY Discounts - Libya's Premier Discount Platform

A comprehensive discount marketplace platform designed specifically for Libya, featuring mobile apps, web portals, and a robust API backend.

## 🏗️ Architecture

### Applications
- **🔧 API** (`apps/api`) - NestJS REST API with PostgreSQL, Redis, and OpenSearch
- **📱 Mobile** (`apps/mobile`) - React Native app with Expo (iOS & Android)
- **👨‍💼 Web Admin** (`apps/web-admin`) - Next.js admin portal
- **🏪 Web Merchant** (`apps/web-merchant`) - Next.js merchant portal

### Packages
- **📊 Schema** (`packages/schema`) - Database schema, migrations, and validation
- **🔧 Shared** (`packages/shared`) - Shared utilities and helpers
- **🎨 UI** (`packages/ui`) - Shared React components
- **🌐 API Client** (`packages/api-client`) - TypeScript API client
- **⚙️ Config** (`packages/config`) - Environment configuration

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm 8+
- Docker & Docker Compose
- PostgreSQL with PostGIS
- Redis

### Development Setup

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo-url>
   cd ly-discounts
   pnpm install
   ```

2. **Start databases:**
   ```bash
   docker-compose up -d
   ```

3. **Set up environment variables:**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Initialize database:**
   ```bash
   pnpm run db:generate
   pnpm run db:push
   pnpm run db:seed
   ```

5. **Start development servers:**
   ```bash
   # All services
   pnpm run dev

   # Individual services
   pnpm run dev --filter=@ly-discounts/api      # API on :3001
   pnpm run dev --filter=@ly-discounts/web-admin # Admin on :3002
   pnpm run dev --filter=@ly-discounts/web-merchant # Merchant on :3003
   ```

6. **Start mobile app:**
   ```bash
   cd apps/mobile
   pnpm start
   ```

## 📱 Features

### For Users (Mobile App)
- 🗺️ Location-based discount discovery
- 🔍 Search offers by category, merchant, or location
- ❤️ Favorite offers and follow merchants
- 📱 QR code redemption
- 🔔 Push notifications for nearby offers
- 🌍 Arabic/English localization

### For Merchants (Web Portal)
- 🏪 Store management with geo-location
- 🎯 Create and manage offers
- 📊 Analytics and performance metrics
- 👥 Customer insights
- 📱 QR code generation and scanning
- ⏰ Business hours management

### For Admins (Admin Portal)
- 👨‍💼 Merchant approval and management
- 📈 System-wide analytics
- 🗂️ Category management
- 👥 User management
- 📊 Data ingestion tools
- 🔍 Content moderation

## 🛠️ Technology Stack

### Backend
- **Framework:** NestJS with TypeScript
- **Database:** PostgreSQL with PostGIS (geospatial)
- **Cache:** Redis
- **Search:** OpenSearch
- **Storage:** AWS S3
- **Authentication:** JWT with phone/OTP
- **API Documentation:** Swagger/OpenAPI

### Frontend
- **Mobile:** React Native with Expo
- **Web:** Next.js 14 with TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand/Redux Toolkit
- **UI Components:** Headless UI, Heroicons

### Infrastructure
- **Containerization:** Docker
- **Orchestration:** Kubernetes
- **Cloud:** AWS (ECS, RDS, ElastiCache, S3)
- **CDN:** CloudFlare
- **Monitoring:** DataDog/Sentry
- **CI/CD:** GitHub Actions

### External Services
- **SMS:** Twilio
- **Email:** Mailgun
- **Push Notifications:** Firebase
- **Maps:** Mapbox
- **Analytics:** PostHog

## 🏗️ Project Structure

```
ly-discounts/
├── apps/
│   ├── api/                 # NestJS API
│   ├── mobile/              # React Native app
│   ├── web-admin/           # Admin portal
│   └── web-merchant/        # Merchant portal
├── packages/
│   ├── api-client/          # API client library
│   ├── config/              # Configuration management
│   ├── schema/              # Database schema
│   ├── shared/              # Shared utilities
│   └── ui/                  # UI components
├── infra/
│   ├── terraform/           # Infrastructure as Code
│   ├── k8s/                 # Kubernetes manifests
│   └── github/              # CI/CD workflows
└── docs/                    # Documentation
```

## 🚀 Deployment

### Development
- API: http://localhost:3001
- Admin: http://localhost:3002  
- Merchant: http://localhost:3003
- Mobile: Expo Dev Client

### Production
- **API:** AWS ECS with Application Load Balancer
- **Web Apps:** Vercel/Netlify with CDN
- **Mobile:** App Store & Google Play Store
- **Database:** AWS RDS with Multi-AZ
- **Cache:** AWS ElastiCache
- **Storage:** AWS S3 with CloudFront

## 📚 API Documentation

Once the API is running, visit:
- **Swagger UI:** http://localhost:3001/api/docs
- **OpenAPI JSON:** http://localhost:3001/api/docs-json

## 🌍 Localization

The platform supports:
- **Arabic (ar)** - Primary language for Libya
- **English (en)** - Secondary language

All user-facing text is internationalized with proper RTL support for Arabic.

## 🧪 Testing

```bash
# Run all tests
pnpm run test

# Run tests for specific package
pnpm run test --filter=@ly-discounts/api

# Run e2e tests
pnpm run test:e2e
```

## 📈 Monitoring & Analytics

- **Application Monitoring:** Sentry for error tracking
- **Infrastructure Monitoring:** DataDog/CloudWatch
- **User Analytics:** PostHog
- **API Monitoring:** Custom metrics with Prometheus

## 🔐 Security

- **Authentication:** JWT with refresh tokens
- **Authorization:** Role-based access control
- **Rate Limiting:** Redis-based rate limiting
- **Input Validation:** Zod schemas
- **Security Headers:** Helmet.js
- **HTTPS:** Enforced in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if needed
5. Submit a pull request

## 📄 License

This project is proprietary and confidential.

## 🆘 Support

For support and questions:
- **Email:** support@ly-discounts.ly
- **Documentation:** `/docs`
- **Issues:** GitHub Issues

---

**Made with ❤️ for Libya** 🇱🇾

---
*Last updated via Cursor IDE - January 2025*

