"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
// Temporarily comment out missing imports
// import { ThrottlerModule } from '@nestjs/throttler';
// import { loadConfig } from '@ly-discounts/config';
const prisma_module_1 = require("./modules/prisma/prisma.module");
// import { RedisModule } from './modules/redis/redis.module';
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const merchants_module_1 = require("./modules/merchants/merchants.module");
const health_module_1 = require("./modules/health/health.module");
// Temporarily comment out missing modules
// import { StoresModule } from './modules/stores/stores.module';
// import { CategoriesModule } from './modules/categories/categories.module';
// import { OffersModule } from './modules/offers/offers.module';
// import { RedemptionsModule } from './modules/redemptions/redemptions.module';
// import { SearchModule } from './modules/search/search.module';
// import { FavoritesModule } from './modules/favorites/favorites.module';
// import { FollowsModule } from './modules/follows/follows.module';
// import { IngestionModule } from './modules/ingestion/ingestion.module';
// import { UploadModule } from './modules/upload/upload.module';
// import { NotificationsModule } from './modules/notifications/notifications.module';
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            // Configuration - simplified for now
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                // load: [loadConfig],
            }),
            // Rate limiting - temporarily disabled
            // ThrottlerModule.forRootAsync({
            //   useFactory: () => ({
            //     ttl: 15 * 60 * 1000, // 15 minutes
            //     limit: 100, // 100 requests per window
            //   }),
            // }),
            // Core modules
            prisma_module_1.PrismaModule,
            // RedisModule,
            // Feature modules - only include existing ones
            health_module_1.HealthModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            merchants_module_1.MerchantsModule,
            // StoresModule,
            // CategoriesModule,
            // OffersModule,
            // RedemptionsModule,
            // SearchModule,
            // FavoritesModule,
            // FollowsModule,
            // IngestionModule,
            // UploadModule,
            // NotificationsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map