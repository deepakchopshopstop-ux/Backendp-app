import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';
import { getEnvironmentConfig } from './environment.config';

export const setupSwagger = (app: INestApplication): void => {
  const config = getEnvironmentConfig();

  const options = new DocumentBuilder()
    .setTitle('Saloon App API')
    .setDescription('RESTful API documentation for Saloon Application')
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth', // This name here is important for matching up with @ApiBearerAuth() in your controller!
    )
    .addTag('auth', 'Authentication endpoints')
    .addTag('users', 'User management endpoints')
    .addTag('health', 'Health check endpoints')
    .addServer(`http://localhost:${config.port}`, 'Development server')
    .addServer('https://staging.yourdomain.com', 'Staging server')
    .addServer('https://yourdomain.com', 'Production server')
    .build();

  const document = SwaggerModule.createDocument(app, options);

  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
    },
    customSiteTitle: 'Saloon App API Documentation',
    customfavIcon: '/favicon.ico',
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info { margin: 50px 0 }
    `,
  });

  console.log(`📚 Swagger documentation: http://localhost:${config.port}/api/docs`);
};
