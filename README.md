# 📋 TaskMaker

Gerenciador de tarefas e objetivos

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![.NET](https://img.shields.io/badge/.NET_11-512BD4?logo=dotnet&logoColor=white)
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
| Backend | ASP.NET Core Web API em C# (REST) |
| Banco de dados | PostgreSQL com SQL puro (`pg`) |
| Testes | Jest e Thunder Client |
| ORM (etapa futura) | Entity Framework Core |

## 📁 Estrutura

```
TaskMaker/
├── backend/    # API em ASP.NET Core
├── frontend/   # Interface em Angular
├── database/   # Scripts SQL
└── docs/       # Documentação
```

## 🚀 Como rodar

### Pré-requisitos

- Node.js e npm
- SDK do .NET 11 e runtime do ASP.NET Core
- PostgreSQL

### Banco de dados

```bash
sudo -u postgres createuser --pwprompt taskmaker_user
sudo -u postgres createdb -O taskmaker_user taskmaker
psql -h localhost -U taskmaker_user -d taskmaker -f database/schema.sql
```

### Backend

```bash
cd backend/TaskMaker.Api
dotnet run
```

A API fica em `http://localhost:5271`. Para testar, acesse `/weatherforecast`.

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
