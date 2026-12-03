# Frontend - Gerenciamento de Atendimentos

Interface web desenvolvida com **React.js e Vite**, responsável pela interação do usuário com o sistema de gerenciamento de atendimentos.

A aplicação consome a API REST desenvolvida em Node.js para realizar as operações de gerenciamento.

## Tecnologias utilizadas

- React.js
- Vite
- JavaScript
- CSS
- Context API
- Fetch API

## Estrutura do projeto

```text
frontend/
│
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── Header.jsx
│   │   ├── TicketForm.jsx
│   │   ├── TicketItem.jsx
│   │   ├── TicketList.jsx
│   │   └── TicketSearch.jsx
│   │
│   ├── context/
│   │   ├── TicketContext.jsx
│   │   ├── TicketFormContext.jsx
│   │   └── TicketSearchContext.jsx
│   │
│   ├── services/
│   │   └── TicketService.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
├── index.html
├── package.json
└── README.md
```

## Instalação

Dentro da pasta frontend, execute:

```bash
npm install
```

## Executar a aplicação

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite disponibilizará o endereço local no terminal.

## Integração com a API

A aplicação realiza requisições HTTP para o backend.

Endereço da API:

`http://localhost:3000/api/tickets`

Operações disponíveis:

- GET: consultar tickets.
- POST: cadastrar tickets.
- PUT: atualizar tickets.
- PATCH: alterar status.
- DELETE: excluir tickets.

**Importante:** o backend precisa estar em execução para que a aplicação consiga acessar os dados.

## Gerenciamento de estado

A aplicação utiliza Context API para compartilhar e gerenciar os dados das tarefas entre os componentes.

O `TicketsContext.jsx` centraliza o estado e disponibiliza as operações:

- getTickets
- createTickets
- updateTickets
- deleteTickets

## Serviços

O arquivo `TicketsService.js` centraliza as chamadas à API, separando a comunicação com o backend da lógica dos componentes React.

## Componentes

A pasta `components` organiza os elementos reutilizáveis da interface, responsáveis pela apresentação e interação com os atendimentos.

## Estilização

A aplicação utiliza CSS para estilização dos componentes.

- `index.css`: estilos globais.
- `App.css`: estilos principais da aplicação.

## Objetivo

Desenvolver uma interface utilizando React.js, componentes reutilizáveis, gerenciamento de estado com Context API e integração com uma API REST desenvolvida em Node.js.