# Gerenciamento de Atendimentos

![Gerenciador de Tarefas](./banner.png)

Aplicação web de gerenciamento de atendimentos desenvolvida com **Node.js, Express, React.js e MySQL**.

O projeto permite cadastrar, consultar, atualizar, concluir e excluir tarefas por meio de uma API REST integrada a uma interface desenvolvida em React.

## Tecnologias utilizadas

### Backend
- Node.js
- Express
- MySQL
- mysql2
- CORS
- dotenv
- Jest
- Supertest
- Swagger

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Context API
- Fetch API

## Funcionalidades

- Listar todos os atendimentos.
- Cadastrar novos atendimentos.
- Consultar um atendimento pelo ID.
- Atualizar informações de um atendimento.
- Alterar o status do atendimento.
- Excluir atendimentos.
- Integrar frontend com backend através de API REST.

## Estrutura do projeto

```text
gerenciamento-atendimentos/
│
├── backend/
│   ├── src/
│   └── README.md
│
├── frontend/
│   ├── src/
│   └── README.md
│
└── README.md
```

## Banco de dados

O projeto utiliza MySQL com o banco de dados `ticket_manager`.

Tabela principal: `tickets`.

Os dados armazenados incluem:
- ID da ticket.
- Título.
- Descrição.
- Requester.
- Category.
- Priority.
- Status.
- Data de criação.
- Data de atualização.

## Como executar o projeto

É necessário ter Node.js, npm e MySQL instalados.

**1. Clonar o repositório**

```bash
git clone https://github.com/albuquerque-katarine/react-node-ticket-manager.git
```

**2. Executar o backend**

```bash
cd backend
npm install
npm start
```

**3. Executar o frontend**

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

**4. Acessar a aplicação**

Abra o endereço disponibilizado pelo Vite no terminal.

Backend:
`http://localhost:3000`

Documentação da API:
`http://localhost:3000/api-docs`

## Documentação

- [Documentação do Backend](backend/README.md)
- [Documentação do Frontend](frontend/README.md)

## Objetivo

Projeto desenvolvido para praticar e demonstrar conhecimentos em desenvolvimento Full Stack, construção de APIs REST, integração com banco de dados relacional e desenvolvimento de interfaces com React.js.