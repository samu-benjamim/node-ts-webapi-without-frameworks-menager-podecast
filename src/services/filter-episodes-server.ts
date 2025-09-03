// Importa o repositório responsável por acessar os dados do arquivo "podcasts.json".
import { repositoryPodcast } from "../repositories/podecasts-repositories";
import { FilterPodCastModel } from "../models/filter-podcast-model";
import { StatusCode } from "../utils/status-code";

// Serviço responsável por filtrar episódios de um podcast específico.
export const serviceFilterEpisodes = async (podcastName: string | undefined): Promise<FilterPodCastModel> => {
    let responseFormat: FilterPodCastModel = {
        statusCode: 0,
        body: [],
    };

    // Extrai o parâmetro "p" da query string (?p=nome).
    const queryString = podcastName?.split("?p=")[1] || "";

    // Consulta o repositório com o nome do podcast e retorna os episódios correspondentes.
    const data = await repositoryPodcast(queryString);

    // Define o status de acordo com o resultado encontrado.
    responseFormat.statusCode = data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT;
    responseFormat.body = data;

    // Retorna os dados no formato esperado pelo controller.
    return responseFormat;
};
