// Importa os decorators usados para validar o body do login.
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

// Define o formato esperado para a rota de login.
export class LoginDto {
  // Exige um email valido.
  @IsEmail()
  email!: string;

  // Exige uma senha em texto e nao vazia.
  @IsString()
  @IsNotEmpty()
  senha!: string;
}
