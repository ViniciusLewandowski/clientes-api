// Importa o decorator Injectable e a interface de middleware do NestJS.
import { Injectable, NestMiddleware } from '@nestjs/common';

// Importa os tipos do Express usados pelo middleware.
import { NextFunction, Request, Response } from 'express';

// Marca a classe para o NestJS conseguir registrar o middleware.
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  // Mede a duracao da requisicao e escreve um log simples no console.
  use(req: Request, res: Response, next: NextFunction): void {
    // Guarda o instante em que a requisicao comecou.
    const inicio = Date.now();

    // Aguarda o fim da resposta para calcular o tempo total.
    res.on('finish', () => {
      const tempo = Date.now() - inicio;

      // Exibe metodo, URL e duracao da requisicao.
      console.log(`[LOG] ${req.method} ${req.originalUrl} - ${tempo}ms`);
    });

    // Libera a execucao para o proximo passo da pipeline.
    next();
  }
}
