// Importa os decorators usados para validar atualizacoes parciais.
import { IsEmail, IsOptional, IsString } from 'class-validator';

// Define o formato aceito para atualizar um cliente.
export class UpdateClienteDto {
  // Permite alterar o nome quando ele vier no body.
  @IsOptional()
  @IsString()
  nome?: string;

  // Permite alterar o email mantendo o formato valido.
  @IsOptional()
  @IsEmail()
  email?: string;

  // Permite alterar o telefone.
  @IsOptional()
  @IsString()
  telefone?: string;

  // Permite alterar o endereco.
  @IsOptional()
  @IsString()
  endereco?: string;
}
