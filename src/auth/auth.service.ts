// Importa o Injectable e a excecao de autenticacao do NestJS.
import { Injectable, UnauthorizedException } from '@nestjs/common';

// Importa o modulo nativo de criptografia do Node.
import crypto from 'node:crypto';

// Importa o promisify para transformar callback em Promise.
import { promisify } from 'node:util';

// Transforma o crypto.scrypt em uma funcao async/await.
const scryptAsync = promisify(crypto.scrypt) as (
  password: string,
  salt: Buffer,
  keylen: number,
) => Promise<Buffer>;

// Define o salt usado na geracao do hash.
const SALT = Buffer.from('batata');

// Define o segredo usado para assinar o JWT.
const JWT_SEGREDO = 'batata';

// Converte um objeto para Base64URL, formato usado no JWT.
function b64url(obj: object): string {
  return Buffer.from(JSON.stringify(obj)).toString('base64url');
}

// Marca a classe como injetavel pelo NestJS.
@Injectable()
export class AuthService {
  // Usuario fixo em memoria para o login.
  private readonly usuario = {
    id: '1',
    email: 'admin@email.com',
    senhaHash: '',
  };

  // Guarda a inicializacao do usuario para evitar corrida no primeiro login.
  private readonly usuarioInicializado: Promise<void>;

  // Inicia a preparacao do hash logo na criacao do service.
  constructor() {
    this.usuarioInicializado = this.inicializarUsuario();
  }

  // Gera o hash da senha inicial do usuario.
  private async inicializarUsuario(): Promise<void> {
    this.usuario.senhaHash = await this.hashSenha('123456');
  }

  // Gera o hash de uma senha usando scrypt.
  async hashSenha(senha: string): Promise<string> {
    const hash = await scryptAsync(senha, SALT, 32);

    return `${SALT.toString('hex')}:${hash.toString('hex')}`;
  }

  // Verifica se a senha digitada bate com o hash salvo.
  async verificarSenha(senha: string, hashSalvo: string): Promise<boolean> {
    const [saltHex, hashHex] = hashSalvo.split(':');

    // Se o hash nao estiver no formato esperado, trata como senha invalida.
    if (!saltHex || !hashHex) {
      return false;
    }

    const salt = Buffer.from(saltHex, 'hex');
    const hashTentativa = await scryptAsync(senha, salt, 32);
    const hashOriginal = Buffer.from(hashHex, 'hex');

    // timingSafeEqual exige buffers do mesmo tamanho.
    if (hashOriginal.length !== hashTentativa.length) {
      return false;
    }

    return crypto.timingSafeEqual(hashOriginal, hashTentativa);
  }

  // Gera um token JWT manual.
  gerarToken(userId: string): string {
    const header = b64url({
      alg: 'HS256',
      typ: 'JWT',
    });

    const payload = b64url({
      sub: userId,
      exp: Date.now() + 3_600_000,
    });

    const assinatura = crypto
      .createHmac('sha256', JWT_SEGREDO)
      .update(`${header}.${payload}`)
      .digest('base64url');

    return `${header}.${payload}.${assinatura}`;
  }

  // Verifica se o token JWT e valido.
  verificarToken(token: string): { sub: string; exp: number } | null {
    const [header, payload, assinatura] = token.split('.');

    if (!header || !payload || !assinatura) {
      return null;
    }

    const assinaturaEsperada = crypto
      .createHmac('sha256', JWT_SEGREDO)
      .update(`${header}.${payload}`)
      .digest('base64url');

    if (assinaturaEsperada !== assinatura) {
      return null;
    }

    const dados = JSON.parse(
      Buffer.from(payload, 'base64url').toString(),
    ) as { sub: string; exp: number };

    if (dados.exp < Date.now()) {
      return null;
    }

    return dados;
  }

  // Faz o login do usuario.
  async login(email: string, senha: string): Promise<{ token: string }> {
    // Garante que o hash inicial ja foi calculado.
    await this.usuarioInicializado;

    if (email !== this.usuario.email) {
      throw new UnauthorizedException('Email ou senha invalidos.');
    }

    const senhaValida = await this.verificarSenha(
      senha,
      this.usuario.senhaHash,
    );

    if (!senhaValida) {
      throw new UnauthorizedException('Email ou senha invalidos.');
    }

    const token = this.gerarToken(this.usuario.id);

    return { token };
  }
}
