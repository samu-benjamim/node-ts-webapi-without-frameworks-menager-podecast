// Importa o repositório responsável por fornecer os dados de podcasts.
// Pode ser de um banco, API externa ou mock local.
import { FilterPodCastModel } from "../models/filter-podcast-model";
import { repositoryPodcast } from "../repositories/podecasts-repositories";
import { StatusCode } from "../utils/status-code";

// Serviço que lista todos os episódios de podcasts.
// Atua como camada intermediária entre o controller e o repository.
export const serviceListEpisodes = async (): Promise<FilterPodCastModel> => {
    let responseFormat: FilterPodCastModel = {
        statusCode: 0,
        body: [],
    };

    // Busca os dados de episódios do repositório.
    const data = await repositoryPodcast();

    // Define o status de acordo com o resultado encontrado.
    responseFormat.statusCode = data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT;
    responseFormat.body = data;

    // Retorna os dados no formato esperado pelo controller.
    return responseFormat;
};
