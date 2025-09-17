import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@ly-discounts/schema';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  constructor(private configService: ConfigService) {
    const databaseUrl = configService.get<string>('database.url');
    
    super({
      datasources: {
        db: {
          url: databaseUrl,
        },
      },
      log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
    });
  }

  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('✅ Connected to database');

      // Enable PostGIS extension if not already enabled
      await this.enablePostGIS();
    } catch (error) {
      this.logger.error('❌ Failed to connect to database:', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('🔌 Disconnected from database');
  }

  private async enablePostGIS() {
    try {
      await this.$executeRaw`CREATE EXTENSION IF NOT EXISTS postgis;`;
      this.logger.log('✅ PostGIS extension enabled');
    } catch (error) {
      this.logger.warn('⚠️ Could not enable PostGIS extension:', error.message);
    }
  }

  // Helper methods for geo queries
  async findNearbyStores(lat: number, lng: number, radiusKm: number) {
    return this.$queryRaw`
      SELECT *, 
        ST_Distance(geom, ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)) * 111.32 as distance_km
      FROM stores 
      WHERE ST_DWithin(geom, ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326), ${radiusKm / 111.32})
      ORDER BY distance_km
    `;
  }

  async findOffersWithinGeoFence(lat: number, lng: number) {
    return this.$queryRaw`
      SELECT * FROM offers 
      WHERE geo_fence IS NOT NULL 
        AND ST_Contains(geo_fence, ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326))
        AND active = true
        AND starts_at <= NOW()
        AND ends_at > NOW()
    `;
  }

  async createStoreWithGeometry(data: {
    merchantId: string;
    name: string;
    phone?: string;
    address: string;
    city: string;
    latitude: number;
    longitude: number;
    timezone?: string;
    amenities?: any;
  }) {
    return this.store.create({
      data: {
        merchantId: data.merchantId,
        name: data.name,
        phone: data.phone,
        address: data.address,
        city: data.city,
        geom: this.$executeRaw`ST_SetSRID(ST_MakePoint(${data.longitude}, ${data.latitude}), 4326)`,
        timezone: data.timezone || 'Africa/Tripoli',
        amenities: data.amenities,
      },
    });
  }
}
