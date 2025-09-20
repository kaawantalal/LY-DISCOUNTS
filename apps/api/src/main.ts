import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// Temporarily comment out Swagger and helmet to fix import errors
// import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
// import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  // Security - temporarily disabled
  // app.use(helmet());

  // CORS
  const corsOrigins = configService.get<string[]>('api.corsOrigins') || ['http://localhost:3000'];
  app.enableCors({
    origin: corsOrigins,
    credentials: true,
  });

  // Global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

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

  const port = configService.get<number>('api.port') || 3001;
  const host = configService.get<string>('api.host') || '0.0.0.0';

  await app.listen(port, host);

  logger.log(`🚀 API server running on http://${host}:${port}`);
  // logger.log(`📚 API documentation available at http://${host}:${port}/api/docs`);
}

bootstrap().catch((error) => {
  console.error('❌ Failed to start server:', error);
  process.exit(1);
});
