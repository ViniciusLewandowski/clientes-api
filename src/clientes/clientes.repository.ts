// Importa o Injectable e a excecao de conflito do NestJS.
import { ConflictException, Injectable } from '@nestjs/common';

// Importa a classe Cliente, que e o tipo base de ClientePF e ClientePJ.
import { Cliente } from './tipos';

// Cria uma classe para encapsular a lista de clientes.
// Em vez de mexer direto em um array solto, a gente controla tudo por metodos.
class ListaClientes {
  // Cria um array privado para armazenar os clientes em memoria.
  private itens: Cliente[] = [];

  // Adiciona um novo cliente dentro da lista.
  adicionar(cliente: Cliente): void {
    this.itens.push(cliente);
  }

  // Busca um cliente pelo id.
  buscarPorId(id: string): Cliente | undefined {
    return this.itens.find((cliente) => cliente.id === id);
  }

  // Remove um cliente da lista pelo id.
  remover(id: string): boolean {
    const index = this.itens.findIndex((cliente) => cliente.id === id);

    if (index === -1) {
      return false;
    }

    this.itens.splice(index, 1);
    return true;
  }

  // Atualiza os dados de um cliente existente.
  atualizar(id: string, dados: Partial<Cliente>): Cliente | null {
    const cliente = this.buscarPorId(id);

    if (!cliente) {
      return null;
    }

    Object.assign(cliente, dados);
    return cliente;
  }

  // Lista os clientes com filtro opcional por nome e paginacao.
  listar(filtroNome?: string, pagina = 1, porPagina = 10): Cliente[] {
    const resultado = filtroNome
      ? this.itens.filter((cliente) =>
          cliente.nome.toLowerCase().includes(filtroNome.toLowerCase()),
        )
      : [...this.itens];

    const inicio = (pagina - 1) * porPagina;
    return resultado.slice(inicio, inicio + porPagina);
  }
}

// Exporta o repository para ser usado no service.
// O repository e responsavel por armazenar, buscar, atualizar e remover clientes.
@Injectable()
export class ClientesRepository {
  // Cria a lista encapsulada de clientes.
  private readonly lista = new ListaClientes();

  // Cria um Map para buscar cliente por id de forma rapida.
  private readonly indicePorId = new Map<string, Cliente>();

  // Cria um Map para buscar cliente por email de forma rapida.
  private readonly indicePorEmail = new Map<string, Cliente>();

  // Cria um Set para guardar os emails ja cadastrados.
  private readonly emails = new Set<string>();

  // Cria um cliente novo.
  async criar(cliente: Cliente): Promise<Cliente> {
    if (this.indicePorId.has(cliente.id)) {
      throw new ConflictException('Id ja cadastrado.');
    }

    if (this.emails.has(cliente.email)) {
      throw new ConflictException('Email ja cadastrado.');
    }

    this.lista.adicionar(cliente);
    this.indicePorId.set(cliente.id, cliente);
    this.indicePorEmail.set(cliente.email, cliente);
    this.emails.add(cliente.email);

    return cliente;
  }

  // Busca cliente pelo id.
  async buscarPorId(id: string): Promise<Cliente | null> {
    return this.indicePorId.get(id) ?? null;
  }

  // Busca cliente pelo email.
  async buscarPorEmail(email: string): Promise<Cliente | null> {
    return this.indicePorEmail.get(email) ?? null;
  }

  // Lista clientes com filtro opcional por nome e paginacao.
  async listar(filtroNome?: string, pagina?: number): Promise<Cliente[]> {
    return this.lista.listar(filtroNome, pagina);
  }

  // Atualiza um cliente pelo id.
  async atualizar(id: string, dados: Partial<Cliente>): Promise<Cliente | null> {
    const clienteAtual = await this.buscarPorId(id);

    if (!clienteAtual) {
      return null;
    }

    const emailAnterior = clienteAtual.email;
    const emailAtualizado = dados.email;

    if (
      emailAtualizado &&
      emailAtualizado !== emailAnterior &&
      this.emails.has(emailAtualizado)
    ) {
      throw new ConflictException('Email ja cadastrado.');
    }

    const clienteAtualizado = this.lista.atualizar(id, dados);

    if (!clienteAtualizado) {
      return null;
    }

    if (clienteAtualizado.email !== emailAnterior) {
      this.indicePorEmail.delete(emailAnterior);
      this.emails.delete(emailAnterior);
      this.indicePorEmail.set(clienteAtualizado.email, clienteAtualizado);
      this.emails.add(clienteAtualizado.email);
    }

    return clienteAtualizado;
  }

  // Remove um cliente pelo id.
  async remover(id: string): Promise<boolean> {
    const cliente = await this.buscarPorId(id);

    if (!cliente) {
      return false;
    }

    this.indicePorId.delete(cliente.id);
    this.indicePorEmail.delete(cliente.email);
    this.emails.delete(cliente.email);

    return this.lista.remover(id);
  }
}
