# 🐳 Dockerizando API - NestJS + Prisma + PostgreSQL

Uma API REST completa construída com NestJS, Prisma ORM e PostgreSQL, totalmente dockerizada para desenvolvimento e produção.

## 📋 Índice

- [🚀 Tecnologias](#-tecnologias)
- [🏗️ Arquitetura](#️-arquitetura)
- [📁 Estrutura do Projeto](#-estrutura-do-projeto)
- [🔧 Configuração e Instalação](#-configuração-e-instalação)
- [🐳 Docker](#-docker)
- [🗄️ Banco de Dados](#️-banco-de-dados)
- [📝 API Endpoints](#-api-endpoints)
- [🧪 Testando a API](#-testando-a-api)
- [📚 Conceitos Importantes](#-conceitos-importantes)
- [🛠️ Comandos Úteis](#️-comandos-úteis)
- [🔍 Troubleshooting](#-troubleshooting)

## 🚀 Tecnologias

- **NestJS** - Framework Node.js para APIs escaláveis
- **Prisma** - ORM moderno e type-safe
- **PostgreSQL** - Banco de dados relacional
- **Docker** - Containerização
- **Docker Compose** - Orquestração de containers
- **TypeScript** - Superset do JavaScript com tipagem
- **Class Validator** - Validação de dados
- **pgAdmin** - Interface web para PostgreSQL

## 🏗️ Arquitetura

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   NestJS API    │    │   PostgreSQL    │
│   (Cliente)     │◄──►│   (Port 3000)   │◄──►│   (Port 5433)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │    pgAdmin      │
                       │   (Port 8080)   │
                       └─────────────────┘
```

## 📁 Estrutura do Projeto

```
dockerizando-api/
├── 📁 src/
│   ├── 📁 prisma/              # Configuração do Prisma
│   │   ├── prisma.module.ts    # Módulo global do Prisma
│   │   └── prisma.service.ts   # Serviço de conexão com DB
│   ├── 📁 user/                # Módulo de Usuários
│   │   ├── 📁 dto/             # Data Transfer Objects
│   │   │   ├── create-user.dto.ts
│   │   │   └── update-user.dto.ts
│   │   ├── user.controller.ts  # Controller REST
│   │   ├── user.service.ts     # Lógica de negócio
│   │   └── user.module.ts      # Módulo do NestJS
│   ├── 📁 post/                # Módulo de Posts
│   │   ├── 📁 dto/             # Data Transfer Objects
│   │   │   ├── create-post.dto.ts
│   │   │   └── update-post.dto.ts
│   │   ├── post.controller.ts  # Controller REST
│   │   ├── post.service.ts     # Lógica de negócio
│   │   └── post.module.ts      # Módulo do NestJS
│   ├── app.module.ts           # Módulo principal
│   ├── app.controller.ts       # Controller principal
│   ├── app.service.ts          # Serviço principal
│   └── main.ts                 # Arquivo de inicialização
├── 📁 prisma/
│   └── schema.prisma           # Schema do banco de dados
├── docker-compose.yml          # Configuração dos containers
├── dockerfile                  # Imagem da aplicação
├── package.json                # Dependências do projeto
└── README.md                   # Este arquivo
```

## 🔧 Configuração e Instalação

### Pré-requisitos

- Node.js 18+
- Docker e Docker Compose
- Git

### 1. Clone o repositório
```bash
git clone <seu-repositorio>
cd dockerizando-api
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:
```env
DATABASE_URL="postgresql://postgres:postgres123@localhost:5433/dockerizando_db?schema=public"
```

### 4. Inicie os containers
```bash
docker-compose up -d
```

### 5. Sincronize o banco de dados
```bash
npx prisma db push
```

### 6. Inicie a aplicação
```bash
npm run start:dev
```

## 🐳 Docker

### Containers Disponíveis

| Container | Porta | Descrição |
|-----------|-------|-----------|
| **api** | 3000 | Aplicação NestJS |
| **db** | 5433 | PostgreSQL |
| **pgadmin** | 8080 | Interface web do PostgreSQL |

### Comandos Docker

```bash
# Iniciar todos os containers
docker-compose up -d

# Parar todos os containers
docker-compose down

# Ver logs de um serviço específico
docker-compose logs api
docker-compose logs db
docker-compose logs pgadmin

# Reconstruir a aplicação
docker-compose up --build

# Acessar o container da aplicação
docker-compose exec api sh

# Acessar o PostgreSQL diretamente
docker-compose exec db psql -U postgres -d dockerizando_db
```

## 🗄️ Banco de Dados

### Schema do Prisma

```prisma
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  posts     Post[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  Int
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("posts")
}
```

### Comandos do Prisma

```bash
# Gerar cliente Prisma
npx prisma generate

# Sincronizar schema com banco (desenvolvimento)
npx prisma db push

# Criar migração
npx prisma migrate dev --name nome_da_migracao

# Aplicar migrações
npx prisma migrate deploy

# Visualizar banco no Prisma Studio
npx prisma studio

# Resetar banco de dados
npx prisma migrate reset

# Validar schema
npx prisma validate
```

### Acessando o pgAdmin

1. Acesse: `http://localhost:8080`
2. **Email**: `admin@dockerizando.com`
3. **Senha**: `admin123`
4. **Configurar servidor**:
   - **Host**: `db`
   - **Port**: `5432`
   - **Database**: `dockerizando_db`
   - **Username**: `postgres`
   - **Password**: `postgres123`

## 📝 API Endpoints

### 👤 Usuários (`/users`)

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| `POST` | `/users` | Criar usuário | `{ "email": "user@email.com", "name": "Nome" }` |
| `GET` | `/users` | Listar todos os usuários | - |
| `GET` | `/users/:id` | Buscar usuário por ID | - |
| `GET` | `/users/:id/posts` | Buscar posts de um usuário | - |
| `PATCH` | `/users/:id` | Atualizar usuário | `{ "name": "Novo Nome" }` |
| `DELETE` | `/users/:id` | Deletar usuário | - |

### 📝 Posts (`/posts`)

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| `POST` | `/posts` | Criar post | `{ "title": "Título", "content": "Conteúdo", "published": true, "authorId": 1 }` |
| `GET` | `/posts` | Listar todos os posts | - |
| `GET` | `/posts?published=true` | Filtrar posts publicados | - |
| `GET` | `/posts/:id` | Buscar post por ID | - |
| `PATCH` | `/posts/:id` | Atualizar post | `{ "title": "Novo Título" }` |
| `DELETE` | `/posts/:id` | Deletar post | - |

## 🧪 Testando a API

### Usando cURL

```bash
# Criar usuário
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email": "joao@email.com", "name": "João Silva"}'

# Listar usuários
curl http://localhost:3000/users

# Criar post
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "Meu primeiro post", "content": "Conteúdo do post", "published": true, "authorId": 1}'

# Listar posts
curl http://localhost:3000/posts

# Filtrar posts publicados
curl http://localhost:3000/posts?published=true
```

### Usando Postman/Insomnia

1. **Base URL**: `http://localhost:3000`
2. **Headers**: `Content-Type: application/json`
3. **Teste os endpoints** listados acima

## 📚 Conceitos Importantes

### 🏗️ Arquitetura NestJS

#### **Módulos**
- **AppModule**: Módulo raiz da aplicação
- **PrismaModule**: Módulo global para acesso ao banco
- **UserModule**: Módulo específico para usuários
- **PostModule**: Módulo específico para posts

#### **Controllers**
- Responsáveis por receber requisições HTTP
- Definem as rotas da API
- Validam dados de entrada
- Chamam os serviços apropriados

#### **Services**
- Contêm a lógica de negócio
- Fazem as operações no banco de dados
- São injetados nos controllers via Dependency Injection

#### **DTOs (Data Transfer Objects)**
- Definem a estrutura dos dados de entrada
- Incluem validações com decorators
- Garantem type safety

### 🗄️ Prisma ORM

#### **Schema**
- Define a estrutura do banco de dados
- Inclui modelos, relacionamentos e configurações
- É a fonte única da verdade para o banco

#### **Client**
- Interface type-safe para o banco
- Gerado automaticamente a partir do schema
- Inclui métodos para todas as operações CRUD

#### **Relacionamentos**
- **One-to-Many**: User → Posts
- **Many-to-One**: Post → User
- Definidos no schema com `@relation`

### 🐳 Docker

#### **Multi-stage Build**
- **Stage 1**: Build da aplicação
- **Stage 2**: Imagem de produção otimizada
- Reduz o tamanho da imagem final

#### **Docker Compose**
- Orquestra múltiplos containers
- Define redes, volumes e dependências
- Facilita o desenvolvimento local

## 🛠️ Comandos Úteis

### Desenvolvimento

```bash
# Instalar dependências
npm install

# Desenvolvimento com hot reload
npm run start:dev

# Build para produção
npm run build

# Iniciar em produção
npm run start:prod

# Executar testes
npm run test

# Linting
npm run lint

# Formatação de código
npm run format
```

### Docker

```bash
# Ver containers rodando
docker ps

# Ver logs em tempo real
docker-compose logs -f

# Parar e remover volumes
docker-compose down -v

# Reconstruir apenas um serviço
docker-compose up --build api

# Executar comando no container
docker-compose exec api npm run test
```

### Banco de Dados

```bash
# Backup do banco
docker-compose exec db pg_dump -U postgres dockerizando_db > backup.sql

# Restaurar backup
docker-compose exec -T db psql -U postgres dockerizando_db < backup.sql

# Conectar ao banco
docker-compose exec db psql -U postgres -d dockerizando_db

# Ver tabelas
docker-compose exec db psql -U postgres -d dockerizando_db -c "\dt"
```

## 🔍 Troubleshooting

### Problemas Comuns

#### **Erro de conexão com banco**
```bash
# Verificar se o container está rodando
docker-compose ps

# Ver logs do PostgreSQL
docker-compose logs db

# Reiniciar containers
docker-compose restart
```

#### **Erro de porta em uso**
```bash
# Verificar portas em uso
netstat -an | findstr :3000
netstat -an | findstr :5433

# Parar containers
docker-compose down
```

#### **Erro de migração**
```bash
# Resetar banco
npx prisma migrate reset

# Sincronizar schema
npx prisma db push
```

#### **Erro de build**
```bash
# Limpar cache do npm
npm cache clean --force

# Reinstalar dependências
rm -rf node_modules package-lock.json
npm install
```

### Logs Importantes

```bash
# Logs da aplicação
docker-compose logs api

# Logs do banco
docker-compose logs db

# Logs do pgAdmin
docker-compose logs pgadmin

# Logs em tempo real
docker-compose logs -f
```

## 🎯 Próximos Passos

1. **Autenticação**: Implementar JWT
2. **Testes**: Adicionar testes unitários e e2e
3. **Documentação**: Swagger/OpenAPI
4. **Cache**: Redis para cache
5. **Monitoramento**: Logs estruturados
6. **CI/CD**: Pipeline de deploy
7. **Segurança**: Rate limiting, CORS, etc.

## 📖 Recursos Adicionais

- [Documentação NestJS](https://docs.nestjs.com/)
- [Documentação Prisma](https://www.prisma.io/docs/)
- [Documentação Docker](https://docs.docker.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

---

