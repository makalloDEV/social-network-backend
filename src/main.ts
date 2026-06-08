import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Глобальная валидация
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // удаляет поля, которых нет в DTO
      forbidNonWhitelisted: true, // ошибка если есть лишние поля
      transform: true, // автоматически преобразует типы
    }),
  );

  // Cookies (для refresh токена)
  app.use(cookieParser());

  // CORS для React (порт 5173)
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true, // разрешить cookies
  });

  // Глобальный префикс /api
  app.setGlobalPrefix('api');

  // // Swagger документация
  // const config = new DocumentBuilder()
  //   .setTitle('Social Network API')
  //   .setDescription(
  //     'API для социальной сети с постами, подписками и уведомлениями',
  //   )
  //   .setVersion('1.0')
  //   .addBearerAuth() // JWT авторизация в Swagger
  //   .addTag('auth', 'Аутентификация')
  //   .addTag('users', 'Пользователи')
  //   .addTag('posts', 'Посты')
  //   .build();
  // const document = SwaggerModule.createDocument(app, config);
  // SwaggerModule.setup('api/docs', app, document);

  // Запуск сервера
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}/api`);
  // console.log(`📚 Swagger: http://localhost:${port}/api/docs`);
}
bootstrap();
