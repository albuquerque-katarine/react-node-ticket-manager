# Backend - API Gerenciamento de Atendimentos

API REST desenvolvida com **Node.js e Express**, integrada ao banco de dados MySQL.

Responsável pelo gerenciamento de atendimentos, disponibilizando endpoints para operações CRUD e alteração do status.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- mysql2
- CORS
- dotenv
- Jest
- Supertest
- Swagger
- swagger-ui-express
- swagger-jsdoc

## Estrutura do projeto

```text
backend/
│
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── swagger.js
│   │
│   ├── controllers/
│   │   └── ticketController.js
│   │
│   ├── middlewares/
│   │   └── errorHandler.js
│   │
│   ├── routes/
│   │   └── ticketRoutes.js
│   │
│   ├── services/
│   │   └── ticketService.js
│   │
│   ├── tests/
│   │   └── ticket.test.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

## Instalação

Dentro da pasta backend, execute:

```bash
npm install
```

## Configuração do banco de dados

Crie o banco de dados MySQL:

```sql
CREATE DATABASE ticket_manager;
```

Configure as variáveis de ambiente no arquivo `.env`:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=ticket_manager
DB_PORT=3306
```

A tabela `tickets` utiliza os seguintes campos:

| Campo | Descrição |
|---|---|
| id | Identificador |
| title | Título do atendimento |
| description | Descrição do atendimento |
| status | Status do atendimento |
| created_at | Data de criação |
| updated_at | Data de atualização |

Status disponíveis:
- ABERTO
- EM_ANDAMENTO
- AGUARDANDO
- CONCLUIDO

## Executar a API

Iniciar o servidor:

```bash
npm start
```

Servidor disponível em:

`http://localhost:3000`

## Endpoints

Base URL:

`http://localhost:3000/api/tickets`

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /api/tickets | Listar atendimentos |
| GET | /api/tickets/:id | Buscar atendimentos por ID |
| POST | /api/tickets | Cadastrar atendimento |
| PUT | /api/tickets/:id | Atualizar atendimento |
| PATCH | /api/tickets/:id/status | Atualizar status |
| DELETE | /api/tickets/:id | Excluir atendimento |

## Exemplo de cadastro

**POST /api/tickets**

```json
{        
    "title": "Impressora sem comunicação",
    "description": "Impressora não responde aos comandos de impressão enviados pelo computador.",
    "requester": "Pedro Santos",
    "category": "Hardware",
    "priority": "Alta",
    "status": "ABERTO"
}
```

## Documentação Swagger

A API possui documentação interativa utilizando Swagger.

Acesse:

`http://localhost:3000/api-docs`

Através da interface é possível consultar os endpoints e testar as requisições HTTP.

## Testes

Os testes automatizados utilizam Jest e Supertest.

Executar os testes:

```bash
npm test
```

Os testes contemplam as operações de consulta, cadastro, atualização, alteração de status e exclusão de atendimentos.

## Objetivo

Desenvolver uma API REST organizada em camadas, utilizando controllers, services, routes, middlewares e integração com banco de dados MySQL.