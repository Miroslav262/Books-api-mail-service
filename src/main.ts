import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Books Email Service')
    .setDescription('API documentation for the Books email microservice')
    .setVersion('1.0')
    .addTag('Email', 'Email sending operations')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document);

  const port = Number(process.env.PORT) || 3001;

  await app.listen(port);

  console.log(`Email service is running on port ${port}`);
  console.log(`Swagger is available at http://localhost:${port}/api`);
}

bootstrap();
