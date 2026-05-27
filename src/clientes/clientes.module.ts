// Importa o decorator Module do NestJS.
import { Module } from '@nestjs/common';

// Importa o controller dos clientes.
import { ClientesController } from './clientes.controller';

// Importa o service e o repository dos clientes.
import { ClientesService } from './clientes.service';
import { ClientesRepository } from './clientes.repository';

// Define o modulo de clientes.
@Module({
  // Controllers que pertencem ao modulo.
  controllers: [ClientesController],

  // Providers disponiveis dentro do modulo.
  providers: [ClientesService, ClientesRepository],
})
export class ClientesModule {}
