# 🎙️ Projeto API Gerenciador de Podcasts

Esta é uma **API RESTful** construída com **Node.js** e **TypeScript** para gerenciar episódios de podcasts.  
A aplicação permite listar todos os episódios ou filtrar episódios específicos por nome de podcast.

---

## 🚀 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/) – Plataforma para execução do JavaScript no backend.
- [TypeScript](https://www.typescriptlang.org/) – Superset do JavaScript com tipagem estática.
- [tsup](https://tsup.egoist.dev/) – Empacotador (bundle) para projetos TypeScript.
- [tsx](https://www.npmjs.com/package/tsx) – Executor de TypeScript sem necessidade de compilação manual.
- [HTTP](https://nodejs.org/api/http.html) – Módulo nativo do Node.js para criar servidores e lidar com requisições.

---

## 📦 Estrutura do Projeto

```bash

    src/
    ├── controllers/
    │ └── podcasts-controller.ts # Controladores das rotas de podcasts
    ├── models/
    │ ├── filter-podcast-model.ts # Modelos para resposta de filtros
    │ └── podecast-models.ts # Modelo do podcast
    ├── repositories/
    │ └── podecasts-repositories.ts # Acesso ao arquivo JSON de podcasts
    ├── services/
    │ ├── filter-episodes-server.ts # Serviço de filtro de episódios
    │ └── list-episodes-server.ts # Serviço de listagem de episódios
    ├── utils/
    │ ├── content-type.ts # Tipos de conteúdo (JSON)
    │ ├── http-methods.ts # Enum de métodos HTTP
    │ └── status-code.ts # Códigos de status HTTP
    ├── routes/
    │ └── routes.ts # Rotas da aplicação
    ├── app.ts # Função principal de tratamento de requisições
    └── server.ts # Inicialização do servidor
```

O arquivo `podcasts.json` (localizado em `repositories`) contém os dados de podcasts simulando um banco de dados.

---

## ⚡ Funcionalidades

1. **Listar todos os episódios de podcasts**

   - Rota: `GET /list`
   - Retorna todos os episódios disponíveis no arquivo JSON.

2. **Filtrar episódios de um podcast específico**
   - Rota: `GET /episode?p=<nome_do_podcast>`
   - Retorna apenas os episódios correspondentes ao nome do podcast informado.

---

## 💻 Como Rodar o Projeto

1. Clone o repositório:

```bash
git clone <URL_DO_SEU_REPOSITORIO>
```

2. Instale as dependências:

```bash
npm install
```

3. Crie um arquivo `.env` (se necessário) e defina a porta:

```
PORT=3000
```

4. Rodar em modo de desenvolvimento:

```bash
npm run start:dev
```

5. Rodar em modo de produção:

```bash
npm run start:dist
```

6. Para rodar em modo watch (atualização automática ao salvar):

```bash
npm run start:dev:watch
```

7. Teste as rotas usando [Postman](https://www.postman.com/) ou outro cliente HTTP.

---

## 📝 Exemplos de Requisição

- **Listar episódios**

```
GET http://localhost:3000/list
```

- **Filtrar episódios por podcast**

```
GET http://localhost:3000/episode?p=NomeDoPodcast
```

---

## 📚 Observações

- Atualmente, a API só suporta requisições **GET**.
- Para adicionar suporte a **POST**, **PUT** ou **DELETE**, é necessário implementar novas rotas e serviços.
- O repositório utiliza um arquivo JSON local como "banco de dados". Em projetos reais, recomenda-se utilizar um banco de dados (SQL ou NoSQL).

---

## ✨ Contribuição

Sinta-se à vontade para enviar **pull requests** ou abrir **issues** para melhorias e correções.

---

```

```
