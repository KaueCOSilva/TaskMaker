# 📋 TaskMaker

Gerenciador de tarefas Full Stack, criado para aprender **NestJS**, **Angular** e **PostgreSQL** na prática.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-0F0F11?logo=angular&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

## ✨ Funcionalidades planejadas

- [ ] Criar, editar e excluir tarefas
- [ ] Controlar o status (A fazer, Em andamento, Concluída)
- [ ] Definir prioridades
- [ ] Filtrar e pesquisar tarefas
- [ ] Visualizar em quadro (Kanban)
- [ ] Integrar a interface web à API

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Frontend | Angular e CSS |
| Backend | NestJS (API REST) |
| Banco de dados | PostgreSQL com SQL puro (`pg`) |
| Testes | Jest e Thunder Client |
| ORM (etapa futura) | Prisma |

## 📁 Estrutura

```
TaskMaker/
├── backend/    # API em NestJS
├── frontend/   # Interface em Angular
├── database/   # Scripts SQL
└── docs/       # Documentação
```

## 🚀 Como rodar

### Pré-requisitos

- Node.js e npm
- PostgreSQL

### Banco de dados

```bash
sudo -u postgres createuser --pwprompt taskmaker_user
sudo -u postgres createdb -O taskmaker_user taskmaker
psql -h localhost -U taskmaker_user -d taskmaker -f database/schema.sql
```

### Backend

```bash
cd backend
npm install
npm run start:dev
```

A API fica em `http://localhost:3000`.

### Frontend

Em outro terminal, a partir da raiz:

```bash
cd frontend
npm install
npm start
```

A interface fica em `http://localhost:4200`.

> A integração da API com o banco e com a interface ainda está em desenvolvimento.

## 🎯 Objetivo

Projeto de estudo: o código é escrito à mão para entender cada parte, do banco de dados à tela.
