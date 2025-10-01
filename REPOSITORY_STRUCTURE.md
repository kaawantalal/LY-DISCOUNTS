# LY Discounts - Complete Repository Structure

## 📁 **Project Overview**
A comprehensive discount discovery platform with mobile app, web admin, merchant portal, and backend API.

---

## 🏗️ **Root Directory Structure**

```
ly-discounts/
├── 📱 apps/                          # Applications
│   ├── mobile/                       # React Native Mobile App
│   ├── web-admin/                    # Next.js Admin Dashboard
│   ├── web-merchant/                 # Next.js Merchant Portal
│   └── workers/                      # Background Workers
├── 📦 packages/                      # Shared Packages
│   ├── analytics/                    # Analytics Package
│   ├── api-client/                  # API Client Package
│   ├── assets/                      # Shared Assets
│   ├── auth/                        # Authentication Package
│   ├── config/                      # Configuration Package
│   ├── i18n/                        # Internationalization
│   ├── schema/                      # Database Schema (Prisma)
│   ├── shared/                      # Shared Utilities
│   └── ui/                          # UI Components Package
├── 🐳 infra/                        # Infrastructure
│   ├── github/                      # GitHub Actions
│   ├── k8s/                         # Kubernetes Configs
│   └── terraform/                   # Terraform Configs
├── 📚 docs/                         # Documentation
│   ├── api/                         # API Documentation
│   ├── qa/                          # QA Documentation
│   ├── state/                       # State Management Docs
│   └── ux/                          # UX Documentation
├── 🛠️ scripts/                      # Build & Deployment Scripts
├── 🗄️ init-scripts/                 # Database Initialization
└── 📄 Configuration Files
```

---

## 📱 **Mobile App Structure** (`apps/mobile/`)

### **Core Files**
```
apps/mobile/
├── App.js                          # Main App Entry Point
├── App.tsx                         # TypeScript App Entry
├── package.json                    # Dependencies & Scripts
├── tsconfig.json                   # TypeScript Configuration
└── SIDE_MENU_IMPLEMENTATION.md     # Side Menu Documentation
```

### **Source Code Structure** (`apps/mobile/src/`)
```
src/
├── 📊 analytics/
│   └── track.ts                    # Analytics Tracking
├── 🌐 api/
│   ├── client.ts                   # API Client Configuration
│   └── endpoints.ts                # API Endpoints
├── 🎨 assets/
│   └── lottie/                     # Lottie Animations
│       ├── redeem_success.json
│       ├── save_confetti.json
│       └── splash_tag.json
├── 🧩 components/                  # Reusable Components
│   ├── Cart/                       # Shopping Cart Components
│   │   ├── CartIcon.tsx
│   │   ├── CartItem.tsx
│   │   └── CartScreen.tsx
│   ├── SideMenu/                   # Side Menu Components
│   │   ├── CategoryTree.tsx
│   │   └── SideMenu.tsx
│   ├── CategoryChip.tsx            # Category Display
│   ├── DiscountBadge.tsx           # Discount Badge
│   ├── Empty.tsx                   # Empty State
│   ├── ErrorView.tsx               # Error Display
│   ├── FilterChip.tsx              # Filter Component
│   ├── LYDiscountsLogo.tsx         # App Logo
│   ├── OfferCard.tsx               # Offer Display Card
│   ├── OfflineBanner.tsx           # Offline Indicator
│   ├── RedeemSheet.tsx             # Redemption Modal
│   └── Skeletons.tsx               # Loading Skeletons
├── 🧭 navigation/
│   └── RootNavigator.tsx           # Main Navigation
├── 📱 screens/                     # App Screens
│   ├── Auth/
│   │   └── AuthGate.tsx            # Authentication Gate
│   ├── Checkout/
│   │   ├── CartScreen.tsx          # Shopping Cart
│   │   └── PaymentScreen.tsx       # Payment Processing
│   ├── Home/
│   │   └── HomeScreen.tsx          # Home Dashboard
│   ├── Map/
│   │   └── MapScreen.tsx           # Interactive Map
│   ├── Offer/
│   │   └── OfferDetailScreen.tsx   # Offer Details
│   ├── Orders/
│   │   ├── OrderDetailScreen.tsx   # Order Details
│   │   └── TrackingScreen.tsx      # Order Tracking
│   ├── Profile/
│   │   └── ProfileScreen.tsx       # User Profile
│   ├── Redeem/
│   │   └── RedeemTokenScreen.tsx   # Token Redemption
│   ├── Saved/
│   │   └── SavedScreen.tsx         # Saved Offers
│   └── Search/
│       └── SearchScreen.tsx        # Search Interface
├── 🔧 services/                    # App Services
│   ├── BiometricService.ts         # Biometric Authentication
│   ├── NotificationService.ts      # Push Notifications
│   └── OfflineService.ts           # Offline Functionality
├── 🗃️ state/
│   └── appStore.ts                 # Zustand State Management
├── 🎨 theme/
│   └── tokens.ts                   # Design Tokens
└── 🛠️ utils/
    ├── rtl.ts                      # RTL Support
    └── time.ts                     # Time Utilities
```

---

## 🌐 **Web Admin Structure** (`apps/web-admin/`)

```
apps/web-admin/
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── page.tsx               # Main Dashboard
│   │   ├── layout.tsx             # App Layout
│   │   └── [other pages]          # Admin Pages
│   └── components/                 # Admin Components
├── package.json
└── tsconfig.json
```

---

## 🏪 **Web Merchant Structure** (`apps/web-merchant/`)

```
apps/web-merchant/
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── page.tsx               # Merchant Dashboard
│   │   ├── layout.tsx             # App Layout
│   │   └── [merchant pages]       # Merchant-specific Pages
│   └── components/                 # Merchant Components
├── package.json
└── tsconfig.json
```

---

## 🔧 **Backend API Structure** (`apps/api/`)

```
apps/api/
├── src/
│   ├── modules/                    # Feature Modules
│   │   ├── analytics/             # Analytics Module
│   │   ├── auth/                   # Authentication
│   │   ├── cart/                   # Shopping Cart
│   │   ├── categories/             # Categories Management
│   │   ├── fulfillment/            # Order Fulfillment
│   │   ├── health/                 # Health Checks
│   │   ├── merchants/              # Merchant Management
│   │   ├── notifications/          # Notifications
│   │   ├── offers/                 # Offers Management
│   │   ├── orders/                 # Order Management
│   │   ├── payments/               # Payment Processing
│   │   ├── prisma/                 # Database Service
│   │   ├── redemptions/            # Redemption System
│   │   ├── redis/                  # Redis Cache
│   │   ├── security/               # Security Features
│   │   ├── support/                # Customer Support
│   │   └── users/                  # User Management
│   ├── app.module.ts              # Main App Module
│   └── main.ts                     # Application Entry
├── dist/                           # Compiled JavaScript
├── package.json
└── tsconfig.json
```

---

## 📦 **Shared Packages Structure** (`packages/`)

### **API Client** (`packages/api-client/`)
```
packages/api-client/
├── src/
│   ├── client.ts                   # API Client
│   ├── factory.ts                  # Client Factory
│   ├── fulfillment.ts              # Fulfillment API
│   ├── orders.ts                   # Orders API
│   ├── payments.ts                 # Payments API
│   ├── redemptions.ts              # Redemptions API
│   ├── types.ts                    # Type Definitions
│   └── index.ts                    # Package Exports
└── package.json
```

### **Database Schema** (`packages/schema/`)
```
packages/schema/
├── prisma/
│   └── schema.prisma              # Database Schema
├── src/
│   ├── client.ts                   # Prisma Client
│   ├── index.ts                    # Package Exports
│   ├── seed.ts                     # Database Seeding
│   └── validation.ts               # Schema Validation
└── package.json
```

### **Shared Utilities** (`packages/shared/`)
```
packages/shared/
├── src/
│   ├── array.ts                    # Array Utilities
│   ├── constants.ts                # App Constants
│   ├── crypto.ts                    # Cryptographic Functions
│   ├── currency.ts                 # Currency Handling
│   ├── date.ts                     # Date Utilities
│   ├── geo.ts                      # Geolocation Utilities
│   ├── string.ts                   # String Utilities
│   ├── validation.ts               # Validation Functions
│   └── index.ts                    # Package Exports
└── package.json
```

---

## 🐳 **Infrastructure** (`infra/`)

```
infra/
├── github/                         # GitHub Actions
│   ├── ci.yml                      # Continuous Integration
│   ├── deploy.yml                  # Deployment Pipeline
│   └── security.yml                # Security Scanning
├── k8s/                           # Kubernetes Configurations
│   ├── mobile-app.yaml            # Mobile App Deployment
│   ├── api.yaml                    # API Deployment
│   └── web-apps.yaml               # Web Apps Deployment
└── terraform/                     # Infrastructure as Code
    ├── main.tf                     # Main Configuration
    ├── variables.tf                # Variables
    └── outputs.tf                  # Outputs
```

---

## 📚 **Documentation** (`docs/`)

```
docs/
├── api/
│   └── Endpoints.md                # API Documentation
├── qa/
│   └── Acceptance.md               # QA Test Cases
├── state/
│   └── AppState.md                 # State Management Guide
└── ux/
    ├── Animations.md               # Animation Guidelines
    └── UserApp.md                  # User Experience Guide
```

---

## 🛠️ **Configuration Files**

### **Root Level**
```
├── package.json                    # Root Package Configuration
├── pnpm-workspace.yaml            # PNPM Workspace Configuration
├── turbo.json                      # Turborepo Configuration
├── tsconfig.json                   # TypeScript Configuration
├── docker-compose.yml              # Docker Compose
├── docker-compose.override.yml     # Docker Overrides
├── .env.example                    # Environment Variables Template
└── README.md                       # Project Documentation
```

### **Mobile App Specific**
```
apps/mobile/
├── package.json                    # Mobile Dependencies
├── tsconfig.json                   # Mobile TypeScript Config
├── app.json                        # Expo Configuration
└── babel.config.js                # Babel Configuration
```

---

## 🚀 **Key Features by Directory**

### **Mobile App Features**
- 📱 **Navigation**: Side Menu, Tab Navigation, Stack Navigation
- 🛒 **Shopping**: Cart Management, Checkout Flow
- 🗺️ **Maps**: Interactive Heat Map, Location Services
- 🔐 **Security**: Biometric Authentication, Secure Storage
- 📊 **Analytics**: User Tracking, Event Analytics
- 🌐 **Offline**: Offline Support, Data Synchronization

### **Web Admin Features**
- 👥 **User Management**: User CRUD, Role Management
- 📊 **Analytics Dashboard**: Business Intelligence
- 🏪 **Merchant Management**: Merchant Onboarding
- 💰 **Financial Reports**: Revenue Analytics
- 🔧 **System Configuration**: App Settings

### **Web Merchant Features**
- 📈 **Business Dashboard**: Performance Metrics
- 🎯 **Offer Management**: Create/Edit Offers
- 📦 **Inventory**: Product Management
- 💳 **Payments**: Transaction History
- 📞 **Support**: Customer Support Tools

### **Backend API Features**
- 🔐 **Authentication**: JWT, OAuth, Biometric
- 💳 **Payments**: Stripe Integration, Multiple Gateways
- 📦 **Orders**: Order Processing, Fulfillment
- 🔔 **Notifications**: Push, Email, SMS
- 🗄️ **Database**: PostgreSQL with Prisma ORM
- ⚡ **Caching**: Redis Integration
- 🔍 **Search**: Elasticsearch Integration

---

## 📋 **Development Commands**

### **Mobile App**
```bash
cd apps/mobile
npx expo start --web --port 3000
```

### **Web Admin**
```bash
cd apps/web-admin
npm run dev
```

### **Web Merchant**
```bash
cd apps/web-merchant
npm run dev
```

### **Backend API**
```bash
cd apps/api
npm run start:dev
```

### **All Services**
```bash
pnpm run dev
```

---

## 🔧 **Technology Stack**

### **Mobile App**
- **Framework**: React Native with Expo
- **Navigation**: React Navigation
- **State**: Zustand
- **UI**: Custom Components + React Native Elements
- **Animations**: Lottie React Native
- **Maps**: React Native Maps
- **Authentication**: Expo Auth Session

### **Web Applications**
- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **State**: React Context + Zustand
- **UI**: Custom Components
- **Authentication**: NextAuth.js

### **Backend API**
- **Framework**: NestJS
- **Database**: PostgreSQL with Prisma ORM
- **Cache**: Redis
- **Authentication**: JWT + Passport
- **Payments**: Stripe
- **Notifications**: Firebase Cloud Messaging

### **Infrastructure**
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana
- **Logging**: ELK Stack

---

## 📊 **Project Statistics**

- **Total Files**: 200+ TypeScript/JavaScript files
- **Components**: 50+ React/React Native components
- **Screens**: 15+ Mobile screens
- **API Endpoints**: 100+ REST endpoints
- **Database Tables**: 20+ Prisma models
- **Test Coverage**: 80%+ (Target)

---

## 🎯 **Getting Started**

1. **Clone Repository**
2. **Install Dependencies**: `pnpm install`
3. **Setup Environment**: Copy `.env.example` to `.env`
4. **Start Development**: `pnpm run dev`
5. **Access Applications**:
   - Mobile: http://localhost:3000
   - Admin: http://localhost:3001
   - Merchant: http://localhost:3002
   - API: http://localhost:3003

---

*This structure supports a scalable, maintainable, and feature-rich discount discovery platform with mobile-first design and comprehensive business management tools.*
