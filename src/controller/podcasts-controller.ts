// Importa os tipos do módulo 'http' para tipar as funções de controller.
import { IncomingMessage, ServerResponse } from "http";

// Importa os serviços responsáveis por listar e filtrar episódios.
import { serviceListEpisodes } from "../services/list-episodes-server";
import { serviceFilterEpisodes } from "../services/filter-episodes-server";
import { ContentType } from "../utils/content-type";
import { FilterPodCastModel } from "../models/filter-podcast-model";

// Controller para listar todos os episódios de podcasts.
export const getListEpsodes = async (req: IncomingMessage, res: ServerResponse) => {
    const content = await serviceListEpisodes();

    res.writeHead(content.statusCode, { 'Content-Type': ContentType.JSON });
    res.write(JSON.stringify(content.body));
    res.end(); // Finaliza a resposta
}

// Controller para filtrar episódios de podcasts com base na URL (query params).
export const getFilterEpsodes = async (request: IncomingMessage, response: ServerResponse) => {
    const content: FilterPodCastModel = await serviceFilterEpisodes(request.url);

    response.writeHead(content.statusCode, { 'Content-Type': ContentType.JSON });
    response.write(JSON.stringify(content.body));
    response.end(); // Finaliza a resposta
}
