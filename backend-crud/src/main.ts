import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      // 전역 ValidationPipe의 목적은 요청 파이프라인 입구에게 검증을 강제하는 장치히며, 코드 중복과 누락을 방지 가능
      whitelist: true, // DTO에 정의되지 않은 필드는 자동 제거
      forbidNonWhitelisted: true, // DTO에 없는 필드가 오면 400 에러로 차단
      transform: true, // 쿼리 및 바디 문자열을 DTO 타입에 맞게 변환 "1" -> 1
    }),
  );

  await app.listen(process.env.PORT || 3000);
}
void bootstrap();
