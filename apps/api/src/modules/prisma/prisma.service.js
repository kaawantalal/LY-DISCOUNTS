"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var PrismaService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const schema_1 = require("@ly-discounts/schema");
let PrismaService = PrismaService_1 = class PrismaService extends schema_1.PrismaClient {
    configService;
    logger = new common_1.Logger(PrismaService_1.name);
    constructor(configService) {
        const databaseUrl = configService.get('database.url');
        super({
            datasources: {
                db: {
                    url: databaseUrl,
                },
            },
            log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
        });
        this.configService = configService;
    }
    async onModuleInit() {
        try {
            await this.$connect();
            this.logger.log('✅ Connected to database');
            // Enable PostGIS extension if not already enabled
            await this.enablePostGIS();
        }
        catch (error) {
            this.logger.error('❌ Failed to connect to database:', error);
            throw error;
        }
    }
    async onModuleDestroy() {
        await this.$disconnect();
        this.logger.log('🔌 Disconnected from database');
    }
    async enablePostGIS() {
        try {
            await this.$executeRaw `CREATE EXTENSION IF NOT EXISTS postgis;`;
            this.logger.log('✅ PostGIS extension enabled');
        }
        catch (error) {
            this.logger.warn('⚠️ Could not enable PostGIS extension:', error.message);
        }
    }
    // Helper methods for geo queries
    async findNearbyStores(lat, lng, radiusKm) {
        return this.$queryRaw `
      SELECT *, 
        ST_Distance(geom, ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)) * 111.32 as distance_km
      FROM stores 
      WHERE ST_DWithin(geom, ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326), ${radiusKm / 111.32})
      ORDER BY distance_km
    `;
    }
    async findOffersWithinGeoFence(lat, lng) {
        return this.$queryRaw `
      SELECT * FROM offers 
      WHERE geo_fence IS NOT NULL 
        AND ST_Contains(geo_fence, ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326))
        AND active = true
        AND starts_at <= NOW()
        AND ends_at > NOW()
    `;
    }
    async createStoreWithGeometry(data) {
        return this.store.create({
            data: {
                merchantId: data.merchantId,
                name: data.name,
                phone: data.phone,
                address: data.address,
                city: data.city,
                geom: this.$executeRaw `ST_SetSRID(ST_MakePoint(${data.longitude}, ${data.latitude}), 4326)`,
                timezone: data.timezone || 'Africa/Tripoli',
                amenities: data.amenities,
            },
        });
    }
};
exports.PrismaService = PrismaService;
exports.PrismaService = PrismaService = PrismaService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], PrismaService);
//# sourceMappingURL=prisma.service.js.map