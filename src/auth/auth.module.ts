// Importa o decorator Module do NestJS.
import { Module } from '@nestjs/common';

// Importa o controller de autenticação.
import { AuthController } from './auth.controller';

// Importa o service de autenticação.
import { AuthService } from './auth.service';

// Define o módulo de autenticação.
@Module({
  // Registra o controller do Auth.
  controllers: [AuthController],

  // Registra o service do Auth.
  providers: [AuthService],
})

// Exporta o módulo.
export class AuthModule {}