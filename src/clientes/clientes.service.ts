// Importa o Injectable e a excecao de recurso nao encontrado.
import { Injectable, NotFoundException } from '@nestjs/common';

// Importa as classes e tipos criados no arquivo de dominio.
import { ApiResponse, Cliente, resposta } from './tipos';

// Importa o repository, que e responsavel por armazenar e buscar clientes.
import { ClientesRepository } from './clientes.repository';

// Define quais acoes podem existir na auditoria.
type AcaoAuditoria = 'CRIOU' | 'EDITOU' | 'REMOVEU';

// Define o formato de um evento de auditoria.
interface EventoAuditoria {
  // Guarda qual acao foi feita.
  acao: AcaoAuditoria;

  // Guarda o id do cliente afetado.
  clienteId: string;

  // Guarda a data e hora em que a acao aconteceu.
  timestamp: Date;
}

// Cria uma fila de auditoria.
// Fila trabalha no formato FIFO.
class FilaAuditoria {
  // Array privado que vai armazenar os eventos da fila.
  private fila: EventoAuditoria[] = [];

  // Adiciona um evento no final da fila.
  enqueue(evento: EventoAuditoria): void {
    this.fila.push(evento);
  }

  // Processa todos os eventos da fila.
  processar(): void {
    while (this.fila.length > 0) {
      const evento = this.fila.shift();

      if (!evento) {
        continue;
      }

      console.log(
        `[AUDITORIA] ${evento.acao} cliente ${evento.clienteId} em ${evento.timestamp.toISOString()}`,
      );
    }
  }
}

// Cria uma pilha para guardar o historico das acoes.
// Pilha trabalha no formato LIFO.
class HistoricoAcoes {
  // Array privado que vai armazenar as descricoes das acoes.
  private pilha: string[] = [];

  // Define o maximo de acoes que serao guardadas no historico.
  private readonly LIMITE = 10;

  // Adiciona uma nova acao no historico.
  push(descricao: string): void {
    if (this.pilha.length >= this.LIMITE) {
      this.pilha.shift();
    }

    this.pilha.push(descricao);
  }

  // Retorna o historico de acoes.
  listar(): string[] {
    return [...this.pilha].reverse();
  }
}

// Marca essa classe como injetavel pelo NestJS.
@Injectable()
export class ClientesService {
  // Cria uma instancia da fila de auditoria.
  private readonly auditoria = new FilaAuditoria();

  // Cria uma instancia da pilha de historico.
  private readonly historico = new HistoricoAcoes();

  // Recebe o repository pelo sistema de injecao do NestJS.
  constructor(private readonly repository: ClientesRepository) {}

  // Cria um novo cliente.
  async criar(cliente: Cliente): Promise<ApiResponse<Cliente>> {
    const clienteCriado = await this.repository.criar(cliente);

    this.auditoria.enqueue({
      acao: 'CRIOU',
      clienteId: clienteCriado.id,
      timestamp: new Date(),
    });

    this.historico.push(`Criou cliente ${clienteCriado.nome}`);
    this.auditoria.processar();

    return resposta(clienteCriado, 'Cliente criado com sucesso.');
  }

  // Lista clientes com filtro opcional por nome e paginacao.
  async listar(
    filtroNome?: string,
    pagina?: number,
  ): Promise<ApiResponse<Cliente[]>> {
    const clientes = await this.repository.listar(filtroNome, pagina);

    return resposta(clientes, 'Clientes listados com sucesso.');
  }

  // Busca um cliente pelo id.
  async buscarPorId(id: string): Promise<ApiResponse<Cliente>> {
    const cliente = await this.repository.buscarPorId(id);

    if (!cliente) {
      throw new NotFoundException('Cliente nao encontrado.');
    }

    return resposta(cliente, 'Cliente encontrado com sucesso.');
  }

  // Busca um cliente pelo email.
  async buscarPorEmail(email: string): Promise<ApiResponse<Cliente>> {
    const cliente = await this.repository.buscarPorEmail(email);

    if (!cliente) {
      throw new NotFoundException('Cliente nao encontrado.');
    }

    return resposta(cliente, 'Cliente encontrado com sucesso.');
  }

  // Atualiza um cliente pelo id.
  async atualizar(
    id: string,
    dados: Partial<Cliente>,
  ): Promise<ApiResponse<Cliente>> {
    const clienteAtualizado = await this.repository.atualizar(id, dados);

    if (!clienteAtualizado) {
      throw new NotFoundException('Cliente nao encontrado.');
    }

    this.auditoria.enqueue({
      acao: 'EDITOU',
      clienteId: id,
      timestamp: new Date(),
    });

    this.historico.push(`Editou cliente ${clienteAtualizado.nome}`);
    this.auditoria.processar();

    return resposta(clienteAtualizado, 'Cliente atualizado com sucesso.');
  }

  // Remove um cliente pelo id.
  async remover(id: string): Promise<ApiResponse<null>> {
    const removido = await this.repository.remover(id);

    if (!removido) {
      throw new NotFoundException('Cliente nao encontrado.');
    }

    this.auditoria.enqueue({
      acao: 'REMOVEU',
      clienteId: id,
      timestamp: new Date(),
    });

    this.historico.push(`Removeu cliente id=${id}`);
    this.auditoria.processar();

    return resposta(null, 'Cliente removido com sucesso.');
  }

  // Retorna o historico das ultimas acoes.
  async listarHistorico(): Promise<ApiResponse<string[]>> {
    const acoes = this.historico.listar();

    return resposta(acoes, 'Historico listado com sucesso.');
  }
}
