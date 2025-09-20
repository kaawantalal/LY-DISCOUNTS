"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
// Temporarily comment out Swagger and helmet to fix import errors
// import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
// import helmet from 'helmet';
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const logger = new common_1.Logger('Bootstrap');
    // Security - temporarily disabled
    // app.use(helmet());
    // CORS
    const corsOrigins = configService.get('api.corsOrigins') || ['http://localhost:3000'];
    app.enableCors({
        origin: corsOrigins,
        credentials: true,
    });
    // Global validation
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
    // Global prefix
    app.setGlobalPrefix('api/v1');
    // Swagger documentation - temporarily disabled
    // const config = new DocumentBuilder()
    //   .setTitle('LY Discounts API')
    //   .setDescription('Libya-centric discounts marketplace API')
    //   .setVersion('1.0')
    //   .addBearerAuth()
    //   .addTag('auth', 'Authentication endpoints')
    //   .addTag('users', 'User management')
    //   .addTag('merchants', 'Merchant management')
    //   .addTag('stores', 'Store management')
    //   .addTag('categories', 'Category management')
    //   .addTag('offers', 'Offer management')
    //   .addTag('redemptions', 'Redemption management')
    //   .addTag('search', 'Search and discovery')
    //   .addTag('favorites', 'User favorites')
    //   .addTag('follows', 'User follows')
    //   .addTag('ingestion', 'Data ingestion')
    //   .build();
    // const document = SwaggerModule.createDocument(app, config);
    // SwaggerModule.setup('api/docs', app, document, {
    //   swaggerOptions: {
    //     persistAuthorization: true,
    //   },
    // });
    const port = configService.get('api.port') || 3001;
    const host = configService.get('api.host') || '0.0.0.0';
    await app.listen(port, host);
    logger.log(`🚀 API server running on http://${host}:${port}`);
    // logger.log(`📚 API documentation available at http://${host}:${port}/api/docs`);
}
bootstrap().catch((error) => {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map