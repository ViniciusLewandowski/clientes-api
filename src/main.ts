// Importa o NestFactory para iniciar a aplicação.
import { NestFactory } from '@nestjs/core';

// Importa o módulo principal da aplicação.
import { AppModule } from './app.module';

// Importa o ValidationPipe.
// Ele ativa a validação automática dos DTOs.
import { ValidationPipe } from '@nestjs/common';

// Função principal que inicia o NestJS.
async function bootstrap() {
  // Cria a aplicação Nest.
  const app = await NestFactory.create(AppModule);

  // Ativa validação global dos DTOs.
  app.useGlobalPipes(
    new ValidationPipe({
      // Remove campos que não existem no DTO.
      whitelist: true,

      // Bloqueia campos extras enviados na requisição.
      forbidNonWhitelisted: true,

      // Converte tipos automaticamente.
      transform: true,
    }),
  );

  // Inicia o servidor na porta 3000.
  await app.listen(process.env.PORT ?? 3000);
}

// Executa a aplicação.
bootstrap();