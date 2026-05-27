// Importa os decorators usados para validar a criacao de cliente PF.
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

// Define o formato esperado para criar uma pessoa fisica.
export class CreateClientePfDto {
  // Exige um identificador em texto.
  @IsString()
  @IsNotEmpty()
  id!: string;

  // Exige o nome do cliente.
  @IsString()
  @IsNotEmpty()
  nome!: string;

  // Exige um email valido.
  @IsEmail()
  email!: string;

  // Exige o telefone em texto.
  @IsString()
  @IsNotEmpty()
  telefone!: string;

  // Exige o endereco preenchido.
  @IsString()
  @IsNotEmpty()
  endereco!: string;

  // Exige o CPF preenchido.
  @IsString()
  @IsNotEmpty()
  cpf!: string;
}
