import { Topic } from '../types';

export const topics: Topic[] = [
    {
        id: 'redes-http',
        title: 'Redes & HTTP',
        icon: '📡',
        description: 'Entender o fluxo completo de uma requisição: DNS, TCP, TLS, HTTP, headers, status codes e CORS.',

        concepts: [
            {
                id: 'request-flow',
                label: 'Fluxo de uma requisição',
                description: 'Caminho completo: Cliente → DNS → TCP → TLS → HTTP → Servidor → Resposta',
            },
            {
                id: 'dns',
                label: 'DNS e resolução de nomes',
                description: 'Como um domínio (ex: google.com) é traduzido para um IP (142.250.79.46)',
            },
            {
                id: 'tcp-udp',
                label: 'TCP vs UDP',
                description: 'TCP: confiável, ordenado, com handshake. UDP: rápido, sem garantias, usado em streaming/games',
            },
            {
                id: 'tls-https',
                label: 'TLS / HTTPS',
                description: 'Handshake TLS: negociação de cifras, troca de chaves, certificado. HTTPS = HTTP sobre TLS',
            },
            {
                id: 'http-headers',
                label: 'HTTP Headers',
                description: 'Request headers (Host, User-Agent, Accept) e Response headers (Content-Type, Cache-Control, Set-Cookie)',
            },
            {
                id: 'status-codes',
                label: 'HTTP Status Codes',
                description: '1xx Info, 2xx Sucesso, 3xx Redirecionamento, 4xx Erro cliente, 5xx Erro servidor',
            },
            {
                id: 'cors',
                label: 'CORS',
                description: 'Cross-Origin Resource Sharing: política de segurança do browser para requisições entre origens diferentes',
            },
            {
                id: 'keep-alive',
                label: 'Keep-Alive',
                description: 'Reutilização de conexão TCP para múltiplas requisições HTTP (evita overhead de handshake)',
            },
        ],

        exercises: [
            {
                id: 'curl-basic',
                title: 'Fazer requisição com curl -v',
                command: 'curl -v https://httpbin.org/get',
                instructions: 'Execute o comando e identifique: 1) Resolução DNS, 2) Conexão TCP, 3) Handshake TLS, 4) Request/Response HTTP',
                expectedResult: 'Você deve ver linhas começando com * (info), > (request) e < (response)',
            },
            {
                id: 'dns-resolution',
                title: 'Resolver DNS manualmente',
                command: 'nslookup google.com',
                instructions: 'Use nslookup ou dig para ver como um domínio resolve para IP. Observe se há múltiplos IPs (load balancing)',
                expectedResult: 'Lista de IPs associados ao domínio',
            },
            {
                id: 'inspect-headers',
                title: 'Inspecionar headers no DevTools',
                instructions: 'Abra DevTools (F12) → Network → Faça uma requisição → Clique nela → Aba Headers. Identifique: Content-Type, Cache-Control, Set-Cookie',
                expectedResult: 'Entender a diferença entre Request Headers e Response Headers',
            },
            {
                id: 'status-codes-practice',
                title: 'Testar diferentes status codes',
                command: 'curl -v https://httpbin.org/status/404',
                instructions: 'Teste diferentes códigos: /status/200, /status/301, /status/404, /status/500. Observe a resposta.',
                expectedResult: 'Entender o significado de cada família de status (2xx, 3xx, 4xx, 5xx)',
            },
            {
                id: 'cors-error',
                title: 'Provocar erro de CORS',
                instructions: 'No console do browser, execute: fetch("https://google.com"). Observe o erro de CORS. Depois teste com um endpoint que permite CORS: fetch("https://httpbin.org/get")',
                expectedResult: 'Erro "blocked by CORS policy" no primeiro, sucesso no segundo',
            },
            {
                id: 'tls-certificate',
                title: 'Inspecionar certificado TLS',
                command: 'curl -v https://google.com 2>&1 | grep -E "(SSL|subject|issuer|expire)"',
                instructions: 'Observe as informações do certificado: emissor, validade, versão do TLS',
                expectedResult: 'Ver detalhes do certificado e versão TLS (ex: TLSv1.3)',
            },
            {
                id: 'keep-alive-test',
                title: 'Observar Keep-Alive',
                instructions: 'No DevTools → Network, faça várias requisições para o mesmo domínio. Observe a coluna "Connection ID" (se visível) ou o tempo de conexão reduzido nas requisições subsequentes',
                expectedResult: 'Requisições após a primeira são mais rápidas (conexão reutilizada)',
            },
            {
                id: 'http-methods',
                title: 'Testar métodos HTTP',
                command: 'curl -X POST -d "name=test" https://httpbin.org/post',
                instructions: 'Teste GET, POST, PUT, DELETE. Observe como os dados são enviados e como o servidor responde',
                expectedResult: 'httpbin.org ecoa os dados enviados, mostrando como cada método funciona',
            },
        ],

        resources: [
            {
                type: 'docs',
                title: 'MDN - HTTP',
                url: 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP',
            },
            {
                type: 'docs',
                title: 'MDN - CORS',
                url: 'https://developer.mozilla.org/pt-BR/docs/Web/HTTP/CORS',
            },
            {
                type: 'article',
                title: 'How DNS Works (comic)',
                url: 'https://howdns.works/',
            },
            {
                type: 'article',
                title: 'HTTP Status Codes Cheatsheet',
                url: 'https://httpstatuses.com/',
            },
            {
                type: 'docs',
                title: 'httpbin.org - HTTP testing',
                url: 'https://httpbin.org/',
            },
        ],
    },

    // Placeholders para outros módulos (implementar depois do MVP)
    {
        id: 'bancos-dados',
        title: 'Bancos de Dados',
        icon: '🗄️',
        description: 'ACID, índices, transações, normalização, SQL vs NoSQL',
        concepts: [],
        exercises: [],
        resources: [],
    },
    {
        id: 'estruturas-algoritmos',
        title: 'Estruturas de Dados & Algoritmos',
        icon: '🧠',
        description: 'Arrays, árvores, grafos, hashmaps, ordenação, Big-O',
        concepts: [],
        exercises: [],
        resources: [],
    },
    {
        id: 'sistemas-distribuidos',
        title: 'Sistemas Distribuídos',
        icon: '🧩',
        description: 'Threads, concorrência, CAP theorem, filas, idempotência',
        concepts: [],
        exercises: [],
        resources: [],
    },
    {
        id: 'design-software',
        title: 'Design de Software',
        icon: '🧱',
        description: 'SOLID, separação de responsabilidades, design patterns',
        concepts: [],
        exercises: [],
        resources: [],
    },
    {
        id: 'testes-qualidade',
        title: 'Testes & Qualidade',
        icon: '🧪',
        description: 'Unit tests, integration tests, TDD',
        concepts: [],
        exercises: [],
        resources: [],
    },
    {
        id: 'devops-observabilidade',
        title: 'DevOps & Observabilidade',
        icon: '🚀',
        description: 'CI/CD, Docker, logs, métricas, health checks',
        concepts: [],
        exercises: [],
        resources: [],
    },
    {
        id: 'ddd-intro',
        title: 'DDD (Introdução)',
        icon: '🧭',
        description: 'Bounded contexts, Ubiquitous Language, modelagem de domínio',
        concepts: [],
        exercises: [],
        resources: [],
    },
];

// Helper para buscar tópico por ID
export const getTopicById = (id: string): Topic | undefined => {
    return topics.find((topic) => topic.id === id);
};
