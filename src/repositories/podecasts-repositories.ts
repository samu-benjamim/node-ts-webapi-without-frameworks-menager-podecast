// Importa módulos do Node.js para manipulação de arquivos e caminhos.
import fs from "fs";
import path from "path";

// Importa o tipo do modelo de dados para tipagem segura no TypeScript.
import { PodcastModel } from "../models/podecast-models";

// Caminho absoluto do arquivo JSON que contém os podcasts.
const pathData = path.join(__dirname, "../repositories/podcasts.json");

// Repositório responsável por acessar os dados de podcasts.
// Se "podcastName" for informado, retorna apenas os episódios correspondentes; caso contrário, retorna todos.
export const repositoryPodcast = async (podcastName?: string): Promise<PodcastModel[]> => {
    // Lê o arquivo JSON como string e converte para objeto JavaScript.
    const rawData = fs.readFileSync(pathData, "utf-8");
    let jsonFile = JSON.parse(rawData);

    // Filtra os podcasts pelo nome, se informado.
    if (podcastName) {
        jsonFile = jsonFile.filter(
            (podcast: PodcastModel) => podcast.podcastName === podcastName
        );
    }

    // Retorna os dados (todos ou filtrados) para o service.
    return jsonFile;
};
