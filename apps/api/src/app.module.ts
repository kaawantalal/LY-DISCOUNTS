import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
// Temporarily comment out missing imports
// import { ThrottlerModule } from '@nestjs/throttler';
// import { loadConfig } from '@ly-discounts/config';
import { PrismaModule } from './modules/prisma/prisma.module';
// import { RedisModule } from './modules/redis/redis.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { MerchantsModule } from './modules/merchants/merchants.module';
import { HealthModule } from './modules/health/health.module';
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

@Module({
  imports: [
    // Configuration - simplified for now
    ConfigModule.forRoot({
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
    PrismaModule,
    // RedisModule,

    // Feature modules - only include existing ones
    HealthModule,
    AuthModule,
    UsersModule,
    MerchantsModule,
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
export class AppModule {}
