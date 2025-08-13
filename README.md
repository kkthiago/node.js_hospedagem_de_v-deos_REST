# 🎥 API de Gerenciamento de Vídeos em NODE.JS

![Node.js](https://img.shields.io/badge/Node.js-16+-green) ![Fastify](https://img.shields.io/badge/Fastify-4+-blue) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue) ![License](https://img.shields.io/badge/license-MIT-lightgrey)

Uma **API REST** desenvolvida com **Node.js**, **Fastify** e **PostgreSQL** para o gerenciamento de vídeos.
Permite **criar, listar, buscar, atualizar e remover** vídeos de forma rápida, segura e escalável.

---

## ✨ Funcionalidades

* 📌 **Cadastrar vídeos** com título, descrição, URL e duração.
* 🔍 **Buscar vídeos** por título (consulta parcial com `ILIKE`).
* 📋 **Listar todos os vídeos** disponíveis no banco de dados.
* ✏️ **Atualizar informações** de um vídeo existente.
* 🗑️ **Remover vídeos** pelo `id`.

---

## 🛠️ Tecnologias Utilizadas

| Camada          | Ferramentas                                         |
| --------------- | --------------------------------------------------- |
| Linguagem       | Node.js (ES Modules)                                |
| Servidor HTTP   | Fastify                                             |
| Banco de Dados  | PostgreSQL                                          |
| Conexão SQL     | [postgres.js](https://github.com/porsager/postgres) |
| UUIDs           | `crypto.randomUUID()`                               |
| Ambiente Dev    | Nodemon                                             |
| Testes de rotas | Arquivo `.http` no VSCode/Insomnia/Postman          |

---

## 📦 Instalação

### Pré-requisitos

* [Node.js 16+](https://nodejs.org/)
* [PostgreSQL 14+](https://www.postgresql.org/)
* (Opcional) [Docker](https://www.docker.com/) + Docker Compose

### Passos

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/api-videos.git
cd api-videos

# Instale as dependências
npm install

# Configure o banco de dados no arquivo .env
DATABASE_URL=postgres://usuario:senha@localhost:5432/nome_banco
PORT=3333
```

```bash
# Executar em modo desenvolvimento
npm run dev
```

---

## 🔌 Endpoints

### 📌 Criar vídeo

`POST /videos`

```json
{
  "title": "Meu vídeo",
  "description": "Descrição incrível",
  "url": "http://meuservidor.com/video.mp4",
  "duration": 120
}
```

---

### 📋 Listar vídeos

`GET /videos`

### 🔍 Buscar vídeos por título

`GET /videos?search=palavra`

---

### ✏️ Atualizar vídeo

`PUT /videos/:id`

```json
{
  "title": "Título atualizado",
  "description": "Descrição alterada",
  "url": "http://meuservidor.com/video-novo.mp4",
  "duration": 150
}
```

---

### 🗑️ Deletar vídeo

`DELETE /videos/:id`

---

## 🗂️ Estrutura do Projeto

```
📦 api-videos
 ┣ 📂 src
 ┃ ┣ 📜 database-postgres.js   # Classe para interagir com o PostgreSQL
 ┃ ┣ 📜 routes.http            # Testes de rotas (VSCode/Insomnia)
 ┃ ┗ 📜 server.js              # Configuração e inicialização do Fastify
 ┣ 📜 package.json
 ┣ 📜 .env.example
 ┗ 📜 README.md
```

---

## 📜 Exemplo de Retorno JSON

```json
[
  {
    "id": "7fd9b9d3-8cbe-4af7-9cb8-0837ac44c92c",
    "title": "Meu vídeo",
    "description": "Descrição incrível",
    "url": "http://meuservidor.com/video.mp4",
    "duration": 120
  },
  {
    "id": "1b2a3c4d-5678-90ef-gh12-ijklmnopqrst",
    "title": "Outro vídeo",
    "description": "Mais um teste",
    "url": "http://meuservidor.com/novo.mp4",
    "duration": 95
  }
]
```

---

## 🤝 Contribuição

1. Faça um fork
2. Crie uma branch (`git checkout -b feature/minha-feature`)
3. Commit suas mudanças (`git commit -m 'Adicionei algo'`)
4. Push para a branch (`git push origin feature/minha-feature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Consulte o arquivo `LICENSE` para mais detalhes.


