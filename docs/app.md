# Nome do Aplicativo

Podcast Manager

### Descrição

Um app a estilo netflix, aonde passa centralizar diferentes episódio podcasts separados por categoia

### Domínio

Podcasts feitos em aula

### Feat'ures

- Listar' os episódios dos podcasts em sessões de categorias
  - [s'aúde, fitness, mentalidade, humor]
- Filtrar eposódios por nome de podcast

## Como

### Feature:

Listar' os episódios dos podcasts em sessões de categorias

### Como vou implementar

GET: retorna lista de episódios

response:

    '''js
    [
    {
    podcastName: "flow",
    eposodio: "CBUM - Flow #319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg?sqp=-oaymwEcCNAFEJQDSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLDrkn0FBDuol1SvDUAOsK-qXsGhfQ",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
    categories: ["saúde","bodybuilder"],
    },
    {
    podcastName: "flow",
    eposodio: "BAIANO LOL - Flow #320",
    videoId: "B6HTNXEkxqY",
    cover: "https://i.ytimg.com/vi/B6HTNXEkxqY/hq720.jpg?sqp=-oaymwEcCNAFEJQDSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLAvyZ_zW19tLo35hLM7W0Kn7EUuIQ",
    link: "https://www.youtube.com/watch?v=B6HTNXEkxqY",
    categories: ["gamer","streamer"],
    },
    ...
    ]
    '''
