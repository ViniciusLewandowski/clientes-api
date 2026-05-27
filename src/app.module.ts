// Importa o Module para definir o módulo principal.
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

// Importa o módulo de clientes.
import { ClientesModule } from './clientes/clientes.module';

// Importa o módulo de autenticação.
import { AuthModule } from './auth/auth.module';

// Importa o middleware de log.
import { LoggerMiddleware } from './common/middlewares/logger.middleware';

@Module({
  imports: [ClientesModule, AuthModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}