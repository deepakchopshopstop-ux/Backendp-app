import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { getEnvironmentConfig } from './config/environment.config';
import { setupSwagger } from './config/swagger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  const config = getEnvironmentConfig();

  // Enable CORS
  app.enableCors({
    origin: config.cors.origin,
    credentials: config.cors.credentials,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter());

  // Global response interceptor
  app.useGlobalInterceptors(new TransformInterceptor());

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // Setup Swagger documentation
  if (config.nodeEnv !== 'production') {
    setupSwagger(app);
  }

  await app.listen(config.port);
  
  console.log(`🚀 Application is running on: http://localhost:${config.port}/api/v1`);
  console.log(`🌍 Environment: ${config.nodeEnv}`);
}
bootstrap();
