// Definição da interface Podcast
// Interfaces no TypeScript são usadas para "tipar" objetos, ou seja,
// definir como a estrutura de um dado deve ser.
export interface PodcastModel {
    // Nome do podcast (ex: "PodPah", "Flow", "Inteligência Ltda")
    podcastName: string;

    // Nome ou título do episódio
    eposodio: string;

    // ID do vídeo (por exemplo, para integração com o YouTube)
    videoId: string;

    // Categorias que o episódio pertence (ex: ["Tecnologia", "Ciência"])
    // É um array de strings.
    categories: string[];
}
