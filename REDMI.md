App de Consumo de API – Buscador de Filmes
Descrição do Projeto

Este projeto é um App de Consumo de API, desenvolvido com HTML, CSS e JavaScript puro, demonstrando habilidades em integração com dados reais, manipulação de estados da aplicação e interatividade.

O aplicativo permite pesquisar filmes através da OMDb API, exibindo os resultados em cards dinâmicos, com loading state, mensagens de erro e design responsivo.

Funcionalidades

Busca de filmes com input de pesquisa.

Exibição de resultados em cards dinâmicos com título, ano, tipo e imagem do poster.

Loading state enquanto os dados são carregados.

Mensagens de erro caso nenhum resultado seja encontrado ou haja falha na API.

Filtro/ordenamento opcional para categorizar resultados.

Design responsivo e moderno, com animações leves nos cards ao passar o mouse.

Tecnologias Utilizadas

HTML5 – estrutura semântica do app.

CSS3 – estilização, layout responsivo e hover effects.

JavaScript – manipulação do DOM, consumo de API, gerenciamento de estados da aplicação.

Fetch API – requisições HTTP para a OMDb API.

Estrutura do Projeto
/app-consumo-api
│
├── index.html        # Página principal com HTML, CSS e JS
├── style.css         # (opcional) arquivo CSS separado
├── script.js         # (opcional) arquivo JS separado
└── README.md         # Documentação do projeto

Como Executar o Projeto

Clone o repositório ou baixe os arquivos.

Obtenha uma chave gratuita da OMDb API em OMDb API
.

Substitua YOUR_OMDB_API_KEY no script pelo seu token da API.

Abra o arquivo index.html em qualquer navegador moderno.

Digite o nome de um filme no input e clique em "Buscar".

Extras para Portfólio

Demonstração de integração com API externa e tratamento de respostas dinâmicas.

Estados da aplicação: loading, sucesso e erro.

Cards interativos com design limpo e animações leves.

Responsividade: funciona bem em dispositivos móveis e desktops.

Ideal para mostrar habilidade de criar apps dinâmicos que consomem dados reais.

Próximas Melhorias

Adicionar filtro por ano ou gênero para refinar resultados.

Implementar paginação dos resultados retornados pela API.

Adicionar armazenamento local de favoritos usando LocalStorage.

Permitir visualização detalhada do filme ao clicar no card.