# Generate complete repository structure for LY Discounts

Write-Host "🚀 Generating complete repository structure..." -ForegroundColor Green

# Create all missing directories
$directories = @(
    "apps/mobile/src/screens",
    "apps/mobile/src/components", 
    "apps/mobile/src/navigation",
    "apps/mobile/src/services",
    "apps/mobile/src/utils",
    "apps/mobile/src/types",
    "apps/mobile/src/hooks",
    "apps/mobile/src/store",
    "apps/web-admin/src/app",
    "apps/web-admin/src/components",
    "apps/web-admin/src/pages",
    "apps/web-admin/src/lib",
    "apps/web-admin/src/types",
    "apps/web-admin/public",
    "apps/web-merchant/src/app",
    "apps/web-merchant/src/components", 
    "apps/web-merchant/src/pages",
    "apps/web-merchant/src/lib",
    "apps/web-merchant/src/types",
    "apps/web-merchant/public",
    "apps/workers/src",
    "packages/analytics/src",
    "packages/api-client/src",
    "packages/assets/icons",
    "packages/assets/images",
    "packages/auth/src",
    "packages/i18n/locales",
    "packages/ui/src/components",
    "packages/ui/src/hooks", 
    "packages/ui/src/utils",
    "infra/terraform/aws",
    "infra/terraform/cloudflare",
    "infra/k8s/api",
    "infra/k8s/web",
    "infra/github/workflows",
    "docs/api",
    "docs/deployment",
    "docs/development"
)

foreach ($dir in $directories) {
    New-Item -ItemType Directory -Path $dir -Force | Out-Null
    Write-Host "✓ Created directory: $dir" -ForegroundColor Gray
}

# Create API module directories
$apiModules = @(
    "merchants/dto",
    "stores/dto", 
    "categories/dto",
    "offers/dto",
    "redemptions/dto",
    "search/dto",
    "favorites/dto",
    "follows/dto", 
    "ingestion/dto",
    "upload/dto",
    "notifications/dto"
)

foreach ($module in $apiModules) {
    New-Item -ItemType Directory -Path "apps/api/src/modules/$module" -Force | Out-Null
    Write-Host "✓ Created API module: $module" -ForegroundColor Gray
}

Write-Host "📁 Directory structure created successfully!" -ForegroundColor Green

# Create placeholder files for each app/package
$placeholderFiles = @{
    "apps/mobile/package.json" = @'
{
  "name": "@ly-discounts/mobile",
  "version": "1.0.0",
  "private": true,
  "main": "expo-router/entry",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "build": "eas build",
    "submit": "eas submit",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@expo/vector-icons": "^13.0.0",
    "@react-navigation/native": "^6.1.7",
    "@react-navigation/stack": "^6.3.17",
    "expo": "~49.0.0",
    "expo-camera": "~13.4.2",
    "expo-location": "~16.1.0",
    "expo-notifications": "~0.20.1",
    "expo-router": "^2.0.0",
    "react": "18.2.0",
    "react-native": "0.72.3",
    "react-native-maps": "1.7.1",
    "@ly-discounts/shared": "workspace:*",
    "@ly-discounts/api-client": "workspace:*"
  },
  "devDependencies": {
    "@types/react": "~18.2.14",
    "@types/react-native": "~0.72.2",
    "typescript": "^5.1.3"
  }
}
'@

    "apps/mobile/app.json" = @'
{
  "expo": {
    "name": "LY Discounts",
    "slug": "ly-discounts",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "assetBundlePatterns": [
      "**/*"
    ],
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "ly.discounts.app"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#FFFFFF"
      },
      "package": "ly.discounts.app"
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "plugins": [
      "expo-router",
      "expo-location",
      "expo-camera"
    ]
  }
}
'@

    "apps/mobile/src/app/_layout.tsx" = @'
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
    </Stack>
  );
}
'@

    "apps/mobile/src/app/index.tsx" = @'
import { Text, View, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LY Discounts</Text>
      <Text style={styles.subtitle}>Libya's Premier Discount Platform</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
});
'@

    "apps/web-admin/package.json" = @'
{
  "name": "@ly-discounts/web-admin",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev --port 3002",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "next": "14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@ly-discounts/shared": "workspace:*",
    "@ly-discounts/api-client": "workspace:*",
    "@ly-discounts/ui": "workspace:*",
    "tailwindcss": "^3.3.0",
    "@headlessui/react": "^1.7.17",
    "@heroicons/react": "^2.0.18"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "typescript": "^5.2.0"
  }
}
'@

    "apps/web-admin/src/app/page.tsx" = @'
export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            LY Discounts Admin
          </h1>
          <p className="text-xl text-gray-600">
            Administrative Dashboard for Libya's Discount Platform
          </p>
        </div>
      </div>
    </div>
  );
}
'@

    "apps/web-merchant/package.json" = @'
{
  "name": "@ly-discounts/web-merchant",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev --port 3003",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "next": "14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@ly-discounts/shared": "workspace:*",
    "@ly-discounts/api-client": "workspace:*",
    "@ly-discounts/ui": "workspace:*",
    "tailwindcss": "^3.3.0",
    "@headlessui/react": "^1.7.17",
    "@heroicons/react": "^2.0.18"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "typescript": "^5.2.0"
  }
}
'@

    "apps/web-merchant/src/app/page.tsx" = @'
export default function MerchantDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            LY Discounts Merchant Portal
          </h1>
          <p className="text-xl text-gray-600">
            Manage your stores, offers, and customers
          </p>
        </div>
      </div>
    </div>
  );
}
'@

    "packages/api-client/package.json" = @'
{
  "name": "@ly-discounts/api-client",
  "version": "1.0.0",
  "private": true,
  "description": "API client for LY Discounts",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "clean": "rm -rf dist",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "axios": "^1.5.0",
    "@ly-discounts/schema": "workspace:*"
  },
  "devDependencies": {
    "typescript": "^5.2.2"
  }
}
'@

    "packages/api-client/src/index.ts" = @'
import axios, { AxiosInstance } from 'axios';

export class ApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string, token?: string) {
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });
  }

  // Auth endpoints
  auth = {
    login: (phoneE164: string, deviceHash: string) =>
      this.client.post('/auth/login', { phoneE164, deviceHash }),
    
    verifyOtp: (phoneE164: string, otp: string, deviceHash: string) =>
      this.client.post('/auth/verify-otp', { phoneE164, otp, deviceHash }),
    
    refreshToken: (refreshToken: string) =>
      this.client.post('/auth/refresh', { refreshToken }),
    
    getProfile: () =>
      this.client.get('/auth/profile'),
  };

  // Users endpoints
  users = {
    getProfile: () => this.client.get('/users/profile'),
    updateProfile: (data: any) => this.client.patch('/users/profile', data),
    getStats: () => this.client.get('/users/stats'),
  };

  // Merchants endpoints
  merchants = {
    getAll: (params?: any) => this.client.get('/merchants', { params }),
    getOne: (id: string) => this.client.get(`/merchants/${id}`),
    create: (data: any) => this.client.post('/merchants', data),
    update: (id: string, data: any) => this.client.patch(`/merchants/${id}`, data),
  };

  // Add more endpoint groups as needed...
}

export default ApiClient;
'@

    "packages/ui/package.json" = @'
{
  "name": "@ly-discounts/ui",
  "version": "1.0.0",
  "private": true,
  "description": "Shared UI components for LY Discounts",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "clean": "rm -rf dist",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@headlessui/react": "^1.7.17",
    "@heroicons/react": "^2.0.18",
    "clsx": "^2.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "typescript": "^5.2.2"
  },
  "peerDependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
'@

    "packages/ui/src/index.ts" = @'
// Export all UI components
export * from './components/Button';
export * from './components/Input';
export * from './components/Modal';
export * from './components/Card';
export * from './hooks/useLocalStorage';
export * from './utils/cn';
'@

    "infra/terraform/main.tf" = @'
terraform {
  required_version = ">= 1.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# VPC
module "vpc" {
  source = "./modules/vpc"
  
  project_name = var.project_name
  environment  = var.environment
}

# RDS (PostgreSQL)
module "database" {
  source = "./modules/rds"
  
  project_name = var.project_name
  environment  = var.environment
  vpc_id       = module.vpc.vpc_id
  subnet_ids   = module.vpc.private_subnet_ids
}

# ElastiCache (Redis)
module "redis" {
  source = "./modules/elasticache"
  
  project_name = var.project_name
  environment  = var.environment
  vpc_id       = module.vpc.vpc_id
  subnet_ids   = module.vpc.private_subnet_ids
}

# ECS Cluster for API
module "ecs" {
  source = "./modules/ecs"
  
  project_name = var.project_name
  environment  = var.environment
  vpc_id       = module.vpc.vpc_id
  subnet_ids   = module.vpc.public_subnet_ids
}
'@

    ".github/workflows/deploy.yml" = @'
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      - uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: pnpm
      
      - run: pnpm install
      - run: pnpm run typecheck
      - run: pnpm run lint
      - run: pnpm run test

  deploy-api:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to ECS
        run: |
          echo "Deploy API to AWS ECS"
          # Add ECS deployment steps

  deploy-web:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Vercel
        run: |
          echo "Deploy web apps to Vercel"
          # Add Vercel deployment steps
'@

    "docs/README.md" = @'
# LY Discounts Documentation

Welcome to the LY Discounts project documentation.

## Project Structure

- `/apps/api` - NestJS REST API
- `/apps/mobile` - React Native mobile app
- `/apps/web-admin` - Next.js admin portal
- `/apps/web-merchant` - Next.js merchant portal
- `/packages/schema` - Database schema and validation
- `/packages/shared` - Shared utilities
- `/packages/ui` - Shared UI components
- `/infra` - Infrastructure as Code

## Getting Started

1. Install dependencies: `pnpm install`
2. Set up environment variables
3. Start development: `pnpm run dev`

## Deployment

See `/docs/deployment/` for deployment instructions.
'@

    "docker-compose.yml" = @'
version: '3.8'

services:
  postgres:
    image: postgis/postgis:15-3.3
    environment:
      POSTGRES_DB: ly_discounts
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  opensearch:
    image: opensearchproject/opensearch:2
    environment:
      - discovery.type=single-node
      - DISABLE_SECURITY_PLUGIN=true
    ports:
      - "9200:9200"
    volumes:
      - opensearch_data:/usr/share/opensearch/data

volumes:
  postgres_data:
  redis_data:
  opensearch_data:
'@

    ".env.example" = @'
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ly_discounts"

# Redis
REDIS_URL="redis://localhost:6379"

# OpenSearch
OPENSEARCH_URL="http://localhost:9200"

# JWT Secrets (generate strong secrets)
JWT_SECRET="your-super-secret-jwt-key-here"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-here"

# API Configuration
API_PORT=3001
API_HOST="0.0.0.0"
CORS_ORIGINS="http://localhost:3000,http://localhost:3002,http://localhost:3003"

# AWS S3
S3_ACCESS_KEY_ID="your-aws-access-key"
S3_SECRET_ACCESS_KEY="your-aws-secret-key"
S3_REGION="eu-central-1"
S3_BUCKET="ly-discounts-uploads"

# External Services
TWILIO_ACCOUNT_SID="your-twilio-account-sid"
TWILIO_AUTH_TOKEN="your-twilio-auth-token"
TWILIO_FROM_NUMBER="+1234567890"

MAILGUN_API_KEY="your-mailgun-api-key"
MAILGUN_DOMAIN="your-domain.com"

FIREBASE_PROJECT_ID="your-firebase-project"
FIREBASE_PRIVATE_KEY="your-firebase-private-key"
FIREBASE_CLIENT_EMAIL="your-service-account@your-project.iam.gserviceaccount.com"

# Development
NODE_ENV="development"
'@
}

foreach ($file in $placeholderFiles.Keys) {
    $content = $placeholderFiles[$file]
    New-Item -ItemType File -Path $file -Force | Out-Null
    Set-Content -Path $file -Value $content -Encoding UTF8
    Write-Host "✓ Created file: $file" -ForegroundColor Blue
}

Write-Host ""
Write-Host "🎉 Repository structure generated successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Yellow
Write-Host "1. Copy .env.example to .env and fill in your values"
Write-Host "2. Run: docker-compose up -d (start databases)"
Write-Host "3. Run: pnpm install (install dependencies)"
Write-Host "4. Run: pnpm run db:generate && pnpm run db:push (setup database)"
Write-Host "5. Run: pnpm run dev (start development)"
Write-Host ""
Write-Host "🚀 Your LY Discounts platform is ready for development!" -ForegroundColor Green

