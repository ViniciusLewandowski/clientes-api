// Importa os decorators do NestJS.
import { Body, Controller, Post } from '@nestjs/common';

// Importa o DTO que valida os dados de login.
import { LoginDto } from './dto/login.dto';

// Importa o service de autenticaçao.
import { AuthService } from './auth.service';

// Define o prefixo das rotas.
// Todas começam com /auth.
@Controller('auth')
export class AuthController {
  // Recebe o service pelo sistema de injecao do NestJS.
  constructor(private readonly authService: AuthService) {}

  // POST /auth/login
  // Faz login do usuario.
  @Post('login')
  async login(
    // Recebe e valida os dados enviados no body da requisiçao.
    @Body()
    body: LoginDto,
  ) {
    // Chama o service para executar o login.
    return this.authService.login(body.email, body.senha);
  }
}
