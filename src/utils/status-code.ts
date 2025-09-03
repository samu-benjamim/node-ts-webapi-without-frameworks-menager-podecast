// Enum com todos os principais códigos de status HTTP
export enum StatusCode {
    // -------------------------------
    // 1xx - Respostas Informativas
    // -------------------------------
    CONTINUE = 100,                // O servidor recebeu a solicitação e o cliente pode continuar
    SWITCHING_PROTOCOLS = 101,     // O servidor está mudando de protocolo conforme solicitado pelo cliente
    PROCESSING = 102,              // O servidor está processando, mas a resposta ainda não está pronta
    EARLY_HINTS = 103,             // Indica que o servidor irá enviar os cabeçalhos finais

    // -------------------------------
    // 2xx - Sucesso
    // -------------------------------
    OK = 200,                      // Requisição bem-sucedida
    CREATED = 201,                 // Recurso criado com sucesso
    ACCEPTED = 202,                // Requisição aceita, mas ainda não processada
    NON_AUTHORITATIVE_INFORMATION = 203, // Retorna dados diferentes do servidor original
    NO_CONTENT = 204,              // Requisição bem-sucedida, mas sem conteúdo de retorno
    RESET_CONTENT = 205,           // Requisição bem-sucedida e o cliente deve redefinir a página
    PARTIAL_CONTENT = 206,         // Retorna apenas parte do recurso (downloads parciais)
    MULTI_STATUS = 207,            // Retorna múltiplos status para diferentes operações
    ALREADY_REPORTED = 208,        // O recurso já foi reportado previamente
    IM_USED = 226,                 // O servidor completou a requisição com retorno parcial

    // -------------------------------
    // 3xx - Redirecionamentos
    // -------------------------------
    MULTIPLE_CHOICES = 300,        // Múltiplas opções disponíveis
    MOVED_PERMANENTLY = 301,       // O recurso foi movido permanentemente para outra URL
    FOUND = 302,                   // O recurso foi encontrado em uma nova URL (redirecionamento temporário)
    SEE_OTHER = 303,               // Redireciona para outra URL usando GET
    NOT_MODIFIED = 304,            // Recurso não modificado, pode usar o cache
    USE_PROXY = 305,               // Deve acessar o recurso por meio de um proxy
    TEMPORARY_REDIRECT = 307,      // Redirecionamento temporário (mantém o método HTTP)
    PERMANENT_REDIRECT = 308,      // Redirecionamento permanente (mantém o método HTTP)

    // -------------------------------
    // 4xx - Erros do Cliente
    // -------------------------------
    BAD_REQUEST = 400,             // Requisição inválida ou malformada
    UNAUTHORIZED = 401,            // Necessário autenticação para acessar o recurso
    PAYMENT_REQUIRED = 402,        // Reservado para pagamentos futuros
    FORBIDDEN = 403,               // Acesso negado, mesmo com autenticação
    NOT_FOUND = 404,               // Recurso não encontrado
    METHOD_NOT_ALLOWED = 405,      // Método HTTP não permitido para o recurso
    NOT_ACCEPTABLE = 406,          // Recurso não tem conteúdo compatível com o Accept do cliente
    PROXY_AUTHENTICATION_REQUIRED = 407, // Autenticação no proxy necessária
    REQUEST_TIMEOUT = 408,         // O cliente demorou demais para enviar a requisição
    CONFLICT = 409,                // Conflito no estado do recurso
    GONE = 410,                    // O recurso foi removido permanentemente
    LENGTH_REQUIRED = 411,         // O cabeçalho Content-Length é obrigatório
    PRECONDITION_FAILED = 412,     // Pré-condição enviada falhou
    PAYLOAD_TOO_LARGE = 413,       // O corpo da requisição é muito grande
    URI_TOO_LONG = 414,            // A URL é muito longa
    UNSUPPORTED_MEDIA_TYPE = 415,  // Tipo de mídia não suportado
    RANGE_NOT_SATISFIABLE = 416,   // Intervalo de bytes solicitado não pode ser atendido
    EXPECTATION_FAILED = 417,      // O cabeçalho Expect não pode ser satisfeito
    IM_A_TEAPOT = 418,             // "Sou um bule" — piada do HTTP, usado para erros genéricos
    MISDIRECTED_REQUEST = 421,     // O servidor não pode processar a requisição para esse host
    UNPROCESSABLE_ENTITY = 422,    // Entidade não pode ser processada (erros de validação)
    LOCKED = 423,                  // O recurso está bloqueado
    FAILED_DEPENDENCY = 424,       // Falha por dependência de outro recurso
    TOO_EARLY = 425,               // O servidor não quer processar por estar muito cedo
    UPGRADE_REQUIRED = 426,        // Cliente deve atualizar o protocolo
    PRECONDITION_REQUIRED = 428,   // O servidor exige pré-condições para a requisição
    TOO_MANY_REQUESTS = 429,       // Muitas requisições em pouco tempo (limite atingido)
    REQUEST_HEADER_FIELDS_TOO_LARGE = 431, // Cabeçalhos muito grandes
    UNAVAILABLE_FOR_LEGAL_REASONS = 451,   // Bloqueado por motivos legais

    // -------------------------------
    // 5xx - Erros do Servidor
    // -------------------------------
    INTERNAL_SERVER_ERROR = 500,   // Erro interno no servidor
    NOT_IMPLEMENTED = 501,         // Funcionalidade não implementada
    BAD_GATEWAY = 502,             // O servidor recebeu uma resposta inválida de outro servidor
    SERVICE_UNAVAILABLE = 503,     // O servidor está temporariamente indisponível
    GATEWAY_TIMEOUT = 504,         // Tempo limite atingido no gateway
    HTTP_VERSION_NOT_SUPPORTED = 505, // Versão HTTP não suportada
    VARIANT_ALSO_NEGOTIATES = 506, // Erro de configuração interna
    INSUFFICIENT_STORAGE = 507,    // Servidor não tem espaço suficiente
    LOOP_DETECTED = 508,           // Loop infinito detectado na requisição
    NOT_EXTENDED = 510,            // Extensões adicionais necessárias
    NETWORK_AUTHENTICATION_REQUIRED = 511 // Autenticação de rede necessária
}
