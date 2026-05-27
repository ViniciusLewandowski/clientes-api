// Importa os decorators do NestJS usados para criar as rotas da API.
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

// Importa o service.
// O controller usa o service para acessar as regras de negocio.
import { ClientesService } from './clientes.service';

// Importa as classes dos clientes.
import { ClientePF, ClientePJ } from './tipos';

// Importa os DTOs.
// Eles validam os dados que entram na API.
import { CreateClientePfDto } from './dto/create-cliente-pf.dto';
import { CreateClientePjDto } from './dto/create-cliente-pj.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

// Define o prefixo das rotas.
// Todas as rotas aqui comecam com /clientes
@Controller('clientes')
export class ClientesController {
  // Recebe o service pelo sistema de injecao do NestJS.
  constructor(private readonly service: ClientesService) {}

  // POST /clientes/pf
  // Cria um cliente Pessoa Fisica.
  @Post('pf')
  async criarPF(
    // Recebe e valida os dados enviados no body.
    @Body()
    body: CreateClientePfDto,
  ) {
    // Cria uma instancia da classe ClientePF.
    const cliente = new ClientePF(
      body.id,
      body.nome,
      body.email,
      body.telefone,
      body.endereco,
      body.cpf,
    );

    // Chama o service para criar o cliente.
    return this.service.criar(cliente);
  }

  // POST /clientes/pj
  // Cria um cliente Pessoa Juridica.
  @Post('pj')
  async criarPJ(
    // Recebe e valida os dados enviados no body.
    @Body()
    body: CreateClientePjDto,
  ) {
    // Cria uma instancia da classe ClientePJ.
    const cliente = new ClientePJ(
      body.id,
      body.nome,
      body.email,
      body.telefone,
      body.endereco,
      body.cnpj,
      body.razaoSocial,
    );

    // Chama o service para criar o cliente.
    return this.service.criar(cliente);
  }

  // GET /clientes
  // Lista os clientes cadastrados.
  // Tambem aceita filtro e paginacao.
  @Get()
  async listar(
    // Recebe o nome pela query string.
    @Query('nome')
    nome?: string,

    // Recebe o numero da pagina.
    @Query('pagina')
    pagina?: string,
  ) {
    // Converte a pagina para numero.
    const paginaNumero = pagina ? Number(pagina) : 1;

    // Chama o service para listar os clientes.
    return this.service.listar(nome, paginaNumero);
  }

  // GET /clientes/historico
  // Retorna o historico das ultimas acoes.
  @Get('historico')
  async historico() {
    // Retorna o historico salvo no service.
    return this.service.listarHistorico();
  }

  // GET /clientes/:id
  // Busca um cliente pelo id.
  @Get(':id')
  async buscarPorId(
    // Recebe o id pela URL.
    @Param('id')
    id: string,
  ) {
    // Chama o service para buscar o cliente.
    return this.service.buscarPorId(id);
  }

  // PATCH /clientes/:id
  // Atualiza os dados de um cliente.
  @Patch(':id')
  async atualizar(
    // Recebe o id pela URL.
    @Param('id')
    id: string,

    // Recebe e valida os dados enviados no body.
    @Body()
    body: UpdateClienteDto,
  ) {
    // Chama o service para atualizar o cliente.
    return this.service.atualizar(id, body);
  }

  // DELETE /clientes/:id
  // Remove um cliente pelo id.
  @Delete(':id')
  async remover(
    // Recebe o id pela URL.
    @Param('id')
    id: string,
  ) {
    // Chama o service para remover o cliente.
    return this.service.remover(id);
  }
}
