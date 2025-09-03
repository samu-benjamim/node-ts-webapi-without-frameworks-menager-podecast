// Importa o módulo HTTP do Node.js para criar o servidor.
// O "as http" apenas define o nome do módulo dentro do código.
import * as http from "http";
import { app } from "./app";

// Cria o servidor HTTP usando o método "createServer".
// O servidor usa a função "app" para tratar requisições e respostas.
const server = http.createServer(app);

// Define a porta em que o servidor vai rodar.
// Usa a variável de ambiente "PORT" ou outro valor padrão (ex.: 3000).
const port = process.env.PORT;

// Inicia o servidor na porta definida.
// O callback do "listen" confirma no console quando o servidor está ativo.
server.listen(port, () => {
    console.log(`Servidor iniciado na porta ${port}`);
});
