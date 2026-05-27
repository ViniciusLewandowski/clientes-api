// ─────────────────────────────────────────────────────────────
// Define um Union Type.
// O tipo TipoCliente só pode ser 'PF' ou 'PJ'.
// ─────────────────────────────────────────────────────────────
export type TipoCliente = 'PF' | 'PJ';

// ─────────────────────────────────────────────────────────────
// Cria um Enum para padronizar os status possíveis do cliente.
// Isso evita valores inválidos como "banana" ou "ligado".
// ─────────────────────────────────────────────────────────────
export enum StatusCliente {
  // Cliente ativo no sistema.
  ATIVO = 'ATIVO',

  // Cliente desativado.
  INATIVO = 'INATIVO',

  // Cliente aguardando aprovação/processamento.
  PENDENTE = 'PENDENTE',
}

// ─────────────────────────────────────────────────────────────
// Cria uma interface genérica para padronizar todas as respostas
// da API.
// O <T> significa que o campo data pode ser qualquer tipo.
// ─────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  // Indica se a operação deu certo.
  sucesso: boolean;

  // Mensagem explicando o resultado.
  mensagem: string;

  // Dados retornados pela API.
  data: T;
}

// ─────────────────────────────────────────────────────────────
// Função helper para criar respostas padronizadas.
// Evita repetir o mesmo objeto várias vezes.
// ─────────────────────────────────────────────────────────────
export function resposta<T>(
  // Dados retornados pela API.
  data: T,

  // Mensagem opcional da resposta.
  mensagem = 'OK',
): ApiResponse<T> {
  // Retorna um objeto seguindo o padrão ApiResponse<T>.
  return {
    sucesso: true,
    mensagem,
    data,
  };
}

// ─────────────────────────────────────────────────────────────
// Classe abstrata Cliente.
// Serve como base para ClientePF e ClientePJ.
// Não pode ser instanciada diretamente.
// ─────────────────────────────────────────────────────────────
export abstract class Cliente {
  // Identificador único do cliente.
  id: string;

  // Nome do cliente.
  nome: string;

  // Email do cliente.
  email: string;

  // Telefone do cliente.
  telefone: string;

  // Endereço do cliente.
  endereco: string;

  // Status do cliente.
  // Por padrão todo cliente começa como ATIVO.
  status: StatusCliente = StatusCliente.ATIVO;

  // Define o tipo do cliente.
  // readonly significa que não pode ser alterado depois.
  readonly tipo: TipoCliente;

  // Constructor da classe base.
  constructor(
    // Id recebido na criação.
    id: string,

    // Nome recebido na criação.
    nome: string,

    // Email recebido na criação.
    email: string,

    // Telefone recebido na criação.
    telefone: string,

    // Endereço recebido na criação.
    endereco: string,

    // Tipo recebido na criação.
    tipo: TipoCliente,
  ) {
    // Salva o id dentro do objeto.
    this.id = id;

    // Salva o nome dentro do objeto.
    this.nome = nome;

    // Salva o email dentro do objeto.
    this.email = email;

    // Salva o telefone dentro do objeto.
    this.telefone = telefone;

    // Salva o endereço dentro do objeto.
    this.endereco = endereco;

    // Salva o tipo dentro do objeto.
    this.tipo = tipo;
  }
}

// ─────────────────────────────────────────────────────────────
// Classe ClientePF.
// Herda todos os campos da classe Cliente.
// Adiciona o campo cpf.
// ─────────────────────────────────────────────────────────────
export class ClientePF extends Cliente {
  // CPF do cliente.
  cpf: string;

  // Constructor do ClientePF.
  constructor(
    // Id do cliente.
    id: string,

    // Nome do cliente.
    nome: string,

    // Email do cliente.
    email: string,

    // Telefone do cliente.
    telefone: string,

    // Endereço do cliente.
    endereco: string,

    // CPF do cliente.
    cpf: string,
  ) {
    // Chama o constructor da classe mãe.
    // Também define automaticamente o tipo como 'PF'.
    super(id, nome, email, telefone, endereco, 'PF');

    // Salva o CPF dentro do objeto.
    this.cpf = cpf;
  }
}

// ─────────────────────────────────────────────────────────────
// Classe ClientePJ.
// Herda todos os campos da classe Cliente.
// Adiciona cnpj e razaoSocial.
// ─────────────────────────────────────────────────────────────
export class ClientePJ extends Cliente {
  // CNPJ da empresa.
  cnpj: string;

  // Razão social da empresa.
  razaoSocial: string;

  // Constructor do ClientePJ.
  constructor(
    // Id da empresa.
    id: string,

    // Nome da empresa.
    nome: string,

    // Email da empresa.
    email: string,

    // Telefone da empresa.
    telefone: string,

    // Endereço da empresa.
    endereco: string,

    // CNPJ da empresa.
    cnpj: string,

    // Razão social da empresa.
    razaoSocial: string,
  ) {
    // Chama o constructor da classe mãe.
    // Também define automaticamente o tipo como 'PJ'.
    super(id, nome, email, telefone, endereco, 'PJ');

    // Salva o CNPJ dentro do objeto.
    this.cnpj = cnpj;

    // Salva a razão social dentro do objeto.
    this.razaoSocial = razaoSocial;
  }
}