// Importa o módulo HTTP do Node.js para criar o servidor e lidar com requisições e respostas.
import * as http from "http";

// Importa as funções responsáveis por tratar as rotas de podcasts.
import { getFilterEpsodes, getListEpsodes } from './controller/podcasts-controller'
import { Routes } from "./routes/routes";
import { HttpMethod } from "./utils/http-methods";
    
// Função principal que atua como "handler" do servidor HTTP.
// Ela recebe a requisição e a resposta, e decide qual rota deve ser atendida.
export const app = async (request: http.IncomingMessage, res: http.ServerResponse) => {

    const baseUrl = request.url?.split("?")[0]; // Extrai apenas a parte principal da URL (sem query params).

    // Rota: Listagem de episódios de podcasts.
    if (request.method === HttpMethod.GET && baseUrl === Routes.LIST) {
        await getListEpsodes(request, res);
    }
        
    // Rota: Filtro de episódios de podcasts.
    if (request.method === HttpMethod.GET && baseUrl === Routes.EPISODE) {
        await getFilterEpsodes(request, res);
    }

    // Obs.: Atualmente só há tratamento para requisições GET.
    // Para suportar POST, PUT ou DELETE, novas condições precisam ser adicionadas.
}
