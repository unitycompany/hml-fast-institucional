/* Biblioteca Fast — conteúdo tirado dos artigos do blog da FAST Sistemas (11/12/2026).
   Temas = categorias dos artigos; normas e referências = fontes citadas nos artigos (links conferidos em 11/12/2026);
   perguntas = do FAQ dos próprios artigos, sem alteração. Textos em espanhol: ./es.ts (chave = frase em português). */

export type Tema = "Sistema Drywall" | "Acústica e Áreas Úmidas" | "Materiais e Obra" | "Forros e Compra";

export const TEMAS: { nome: Tema; resumo: string }[] = [
  {
    nome: "Sistema Drywall",
    resumo: "O que é o drywall e como o sistema funciona, os tipos de chapa (ST, RU e RF), as normas do sistema e quanto peso a parede aguenta.",
  },
  {
    nome: "Acústica e Áreas Úmidas",
    resumo: "Como a parede de drywall isola o som, quando usar lã de vidro, de rocha ou de PET, parede dupla e banda acústica, e os cuidados em banheiro e cozinha.",
  },
  {
    nome: "Materiais e Obra",
    resumo: "Da entrega à execução: receber e armazenar as chapas, marcar a parede, montantes e guias, parafusos, juntas, reforços e instalações elétrica e hidráulica.",
  },
  {
    nome: "Forros e Compra",
    resumo: "Tipos de forro de drywall, forro removível ou corrido, sanca, materiais do forro, preço por m² e o que conferir antes de fechar o pedido.",
  },
];

/** Normas ABNT citadas nos artigos. Os links levam à página de cada norma no catálogo Normas.com.br. */
export const NORMAS: { codigo: string; titulo: string; url: string }[] = [
  {
    codigo: "ABNT NBR 15758",
    titulo: "Sistemas construtivos em chapas de gesso para drywall: projeto, desempenho e procedimentos de montagem e manutenção de paredes, forros e revestimentos.",
    url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/14127/abnt-nbr15758-sistemas-construtivos-em-chapas-de-gesso-para-drywall-projeto-desempenho-procedimentos-executivos-para-montagem-e-manutencao-de-paredes-forros-e-revestimentos",
  },
  {
    codigo: "ABNT NBR 15758-1",
    titulo: "Sistemas em chapas de gesso para drywall, parte 1: requisitos para sistemas usados como paredes.",
    url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/28819/abnt-nbr15758-1-sistemas-construtivos-em-chapas-de-gesso-para-drywall-projeto-e-procedimentos-executivos-para-montagem-parte-1-requisitos-para-sistemas-usados-como-paredes",
  },
  {
    codigo: "ABNT NBR 15758-2",
    titulo: "Sistemas em chapas de gesso para drywall, parte 2: requisitos para sistemas usados como forros.",
    url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/28823/abnt-nbr15758-2-sistemas-construtivos-em-chapas-de-gesso-para-drywall-projeto-e-procedimentos-executivos-para-montagem-parte-2-requisitos-para-sistemas-usados-como-forros",
  },
  {
    codigo: "ABNT NBR 14715-1",
    titulo: "Chapas de gesso para drywall, parte 1: requisitos.",
    url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/29412/abnt-nbr14715-1-chapas-de-gesso-para-drywall-parte-1-requisitos",
  },
  {
    codigo: "ABNT NBR 15217",
    titulo: "Perfilados de aço para sistemas em chapas de gesso para drywall: requisitos e métodos de ensaio.",
    url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/24356/abnt-nbr15217-perfilados-de-aco-para-sistemas-construtivos-em-chapas-de-gesso-para-drywall-requisitos-e-metodos-de-ensaio",
  },
  {
    codigo: "ABNT NBR 15575-4",
    titulo: "Edificações habitacionais, desempenho, parte 4: requisitos para os sistemas de vedações verticais internas e externas.",
    url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/27242/abnt-nbr15575-4-edificacoes-habitacionais-desempenho-parte-4-requisitos-para-os-sistemas-de-vedacoes-verticais-internas-e-externas-svvie",
  },
  {
    codigo: "ABNT NBR 16726",
    titulo: "Feltro de lã de vidro para isolamento acústico e térmico em sistemas de drywall: requisitos e métodos de ensaio.",
    url: "https://normas.com.br/visualizar/abnt-nbr-nm/12451/abnt-nbr16726-feltro-de-la-de-vidro-para-isolamento-acustico-e-termico-em-sistemas-construtivos-em-chapas-de-gesso-para-drywall-requisitos-e-metodos-de-ensaio",
  },
  {
    codigo: "ABNT NBR 16832",
    titulo: "Lãs de PET para isolamento térmico e acústico em sistemas de drywall: requisitos e métodos de ensaio.",
    url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/12827/abnt-nbr16832-sistemas-construtivos-em-chapas-de-gesso-para-drywall-las-de-pet-para-isolamento-termico-e-acustico-requisitos-e-metodos-de-ensaio",
  },
];

/** Referências técnicas citadas nos artigos, por assunto. Só fontes institucionais (associações, governo, pesquisa). */
/** Normas agrupadas por assunto (pelo título de cada norma) para a seção da Biblioteca. */
export const GRUPOS_DE_NORMAS: { nome: string; codigos: string[] }[] = [
  { nome: "Sistema drywall", codigos: ["ABNT NBR 15758", "ABNT NBR 15758-1", "ABNT NBR 15758-2"] },
  { nome: "Chapas e perfis", codigos: ["ABNT NBR 14715-1", "ABNT NBR 15217"] },
  { nome: "Desempenho e isolamento", codigos: ["ABNT NBR 15575-4", "ABNT NBR 16726", "ABNT NBR 16832"] },
];

/** Assunto de cada norma em poucas palavras (tirado do título da própria norma). */
export const ASSUNTO_DA_NORMA: Record<string, string> = {
  "ABNT NBR 15758": "Projeto, desempenho e montagem",
  "ABNT NBR 15758-1": "Paredes",
  "ABNT NBR 15758-2": "Forros",
  "ABNT NBR 14715-1": "Chapas de gesso",
  "ABNT NBR 15217": "Perfis de aço",
  "ABNT NBR 15575-4": "Vedações verticais",
  "ABNT NBR 16726": "Lã de vidro",
  "ABNT NBR 16832": "Lã de PET",
};

/** Foto de produto (de /public/products, as mesmas do site) que ilustra cada norma, com o nome do produto.
    zoom: os recortes têm margens brancas diferentes; amplia cada um para ocupar o quadro sem cortar. */
export const FOTO_DA_NORMA: Record<string, { src: string; produto: string; zoom: number }> = {
  "ABNT NBR 15758": { src: "/products/placa-de-drywall.webp", produto: "Placa de drywall", zoom: 1.45 },
  "ABNT NBR 15758-1": { src: "/products/montante-drywall.webp", produto: "Montante de drywall", zoom: 1.45 },
  "ABNT NBR 15758-2": { src: "/products/f530.webp", produto: "Perfil F530 para forro", zoom: 1.45 },
  "ABNT NBR 14715-1": { src: "/products/placa-ru.webp", produto: "Placa RU", zoom: 1.1 },
  "ABNT NBR 15217": { src: "/products/guia-drywall.webp", produto: "Guia de drywall", zoom: 1.45 },
  "ABNT NBR 15575-4": { src: "/products/placa-glasroc.webp", produto: "Placa Glasroc", zoom: 1 },
  "ABNT NBR 16726": { src: "/products/la-de-vidro.webp", produto: "Lã de vidro", zoom: 1.05 },
  "ABNT NBR 16832": { src: "/products/la-de-pet.webp", produto: "Lã de PET", zoom: 1 },
};

export const REFERENCIAS: { grupo: string; itens: { fonte: string; titulo: string; url: string }[] }[] = [
  {
    grupo: "Setor de drywall",
    itens: [
      { fonte: "Associação Brasileira do Drywall", titulo: "Manuais técnicos de montagem e desempenho", url: "https://drywall.org.br/manuais" },
      { fonte: "Associação Brasileira do Drywall", titulo: "Orientações sobre as chapas e a estocagem", url: "https://www.drywall.org.br/chapas" },
      { fonte: "Associação Brasileira do Drywall", titulo: "Diretrizes de fixação", url: "https://drywall.org.br/fixacao" },
      { fonte: "PSQ Drywall", titulo: "Coletânea de normas técnicas", url: "https://qualidadedrywall.org.br/normas-tecnicas" },
      { fonte: "PSQ Drywall", titulo: "Relatórios setoriais de conformidade", url: "https://qualidadedrywall.org.br/relatorios-setoriais" },
    ],
  },
  {
    grupo: "Acústica e impermeabilização",
    itens: [
      { fonte: "ProAcústica", titulo: "Manuais técnicos", url: "https://www.proacustica.org.br/publicacoes/manuais-tecnicos" },
      { fonte: "ProAcústica", titulo: "Perguntas e respostas mais frequentes", url: "https://www.proacustica.org.br/publicacoes/perguntas-e-respostas-mais-frequentes" },
      { fonte: "ProAcústica", titulo: "Publicações e reportagens", url: "https://www.proacustica.org.br/publicacoes" },
      { fonte: "Instituto Brasileiro de Impermeabilização", titulo: "Biblioteca técnica", url: "https://ibibrasil.org.br/biblioteca" },
      { fonte: "UFSC", titulo: "Pesquisas do Laboratório de Vibrações e Acústica", url: "https://lva.ufsc.br/linhas-de-pesquisa" },
    ],
  },
  {
    grupo: "Qualidade e normas da construção",
    itens: [
      { fonte: "CBIC", titulo: "Portal de Normas Técnicas da construção", url: "https://www.cbic.org.br/normasdaconstrucao" },
      { fonte: "Ministério das Cidades", titulo: "PBQP-H, Programa Brasileiro da Qualidade e Produtividade do Habitat", url: "https://www.gov.br/cidades/pt-br/assuntos/habitacao/pbqp-h" },
      { fonte: "Inmetro", titulo: "Avaliação da conformidade", url: "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade" },
      { fonte: "IPT", titulo: "Ensaios e soluções laboratoriais para sistemas construtivos", url: "https://www.ipt.br/solucoes" },
      { fonte: "SciELO", titulo: "Revista Ambiente Construído", url: "https://www.scielo.br/j/ac" },
    ],
  },
  {
    grupo: "Segurança, responsabilidade técnica e consumo",
    itens: [
      { fonte: "Ministério do Trabalho e Emprego", titulo: "Normas regulamentadoras de segurança do trabalho (NRs)", url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/ctpp-nrs/normas-regulamentadoras-nrs" },
      { fonte: "Confea", titulo: "Anotação de Responsabilidade Técnica (ART)", url: "https://www.confea.org.br/servicos-prestados/anotacao-de-responsabilidade-tecnica-art" },
      { fonte: "Planalto", titulo: "Lei 6.496/1977, que institui a ART", url: "https://www.planalto.gov.br/ccivil_03/leis/l6496.htm" },
      { fonte: "Planalto", titulo: "Lei 12.378/2010, que prevê o RRT de arquitetos", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2010/lei/l12378.htm" },
      { fonte: "Planalto", titulo: "Código de Defesa do Consumidor (Lei 8.078/1990)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm" },
      { fonte: "Senacon", titulo: "Orientações sobre os direitos do consumidor", url: "https://www.gov.br/mj/pt-br/assuntos/seus-direitos/consumidor" },
    ],
  },
];

/** Perguntas tiradas do FAQ dos artigos (texto original), com o artigo de onde vieram. */
export const PERGUNTAS: { tema: Tema; artigo: string; pergunta: string; resposta: string }[] = [
  { tema: "Sistema Drywall", artigo: "drywall-aguenta-peso-como-fixar-prateleira-tv-e-armario",
    pergunta: "Drywall aguenta peso de uma TV grande sem reforço?",
    resposta: "Em geral, não é uma boa aposta. Uma TV grande, sobretudo com braço articulado, cria alavanca e concentra carga em poucos pontos de apoio. Sem montante ou reforço no ponto exato, a fixação depende só da bucha na chapa, e isso exige conferir com cuidado a ficha técnica do suporte e da bucha antes de qualquer decisão." },
  { tema: "Sistema Drywall", artigo: "norma-de-drywall-o-que-dizem-a-nbr-15758-e-a-nbr-15217",
    pergunta: "A NBR 14715 e a NBR 15758 são a mesma coisa?",
    resposta: "Não. A NBR 14715 trata das chapas de gesso como material, com requisitos e métodos de ensaio. A NBR 15758 trata do sistema montado, com projeto, desempenho, montagem e manutenção. As duas se complementam, porque o sistema depende de chapas que atendam ao que o material exige. Por isso, confira as duas no catálogo antes de fechar a compra, e não apenas uma delas." },
  { tema: "Sistema Drywall", artigo: "tipos-de-chapa-de-drywall-st-ru-e-rf-e-onde-usar-cada-uma",
    pergunta: "Uma parede com chapa RF já é corta-fogo?",
    resposta: "Não por si só. A resistência ao fogo pertence ao sistema completo, e não à placa isolada. O projeto precisa indicar o número de camadas, a espessura, a estrutura e o tratamento das juntas, além das selagens quando houver. Confirme a exigência com o projetista e peça a montagem por escrito, porque a exigência de segurança contra incêndio é definida pelo projeto e pela legislação do local." },
  { tema: "Acústica e Áreas Úmidas", artigo: "drywall-em-banheiro-e-cozinha-pode-usar-e-como-proteger",
    pergunta: "A chapa verde (RU) dispensa impermeabilização?",
    resposta: "Não. A chapa RU resiste melhor à umidade intermitente, mas não é impermeável. A base da parede em área molhada continua precisando de impermeabilização contínua, e um artigo técnico consultado afirma que essa camada é obrigatória na base de paredes com chapa RU. Rejunte e cerâmica não fazem esse papel, porque não formam barreira contínua sobre o gesso." },
  { tema: "Acústica e Áreas Úmidas", artigo: "isolamento-acustico-drywall-o-que-realmente-funciona",
    pergunta: "Lã mineral sozinha melhora o isolamento?",
    resposta: "Não de forma suficiente. O material absorvente ajuda dentro da cavidade, mas precisa de massa adequada e de faces desacopladas para render. Segundo a publicação do buildsteel, o tipo de material absorvente tem efeito relativamente pequeno, e sem o desacoplamento de pelo menos uma camada o absorvente fica ineficaz. Trate o enchimento como complemento, depois que massa e desacoplamento estiverem resolvidos." },
  { tema: "Acústica e Áreas Úmidas", artigo: "barulho-na-parede-de-drywall-causas-e-correcoes-de-vedacao",
    pergunta: "Vedar a parede de drywall elimina o barulho por completo?",
    resposta: "Não. Vedar reduz o som que passa pelas aberturas, mas não elimina todo o ruído. Segundo a ProAcústica, o desempenho depende do conjunto, da execução e dos materiais, e um ponto aberto pode anular parte do isolamento previsto. Quando o problema persiste depois da vedação, a origem pode estar na estrutura, numa laje compartilhada ou numa parede geminada. Nesses casos, vale consultar um profissional de acústica antes de gastar com novos materiais." },
  { tema: "Materiais e Obra", artigo: "massa-para-juntas-de-drywall-fita-demaos-e-trincas",
    pergunta: "Posso usar só massa, sem fita, na junta de drywall?",
    resposta: "Não é a orientação das fontes consultadas. A fita de papel microperfurada é a indicada para tratar a junta, e o Espaço Smart associa a ausência de fita a mais fissuras ao longo do tempo. Sem essa armadura, a massa sozinha não acompanha o movimento da emenda, por isso a junta tende a abrir. Para um reparo pequeno de superfície, o caso pode ser diferente, mas a junta entre placas pede fita." },
  { tema: "Materiais e Obra", artigo: "reforco-em-parede-de-drywall-para-tv-armario-e-bancada",
    pergunta: "Posso usar bucha comum de alvenaria em parede de drywall?",
    resposta: "Não, você nunca deve utilizar buchas plásticas tradicionais de alvenaria em paredes de gesso acartonado, pois elas dependem da expansão por pressão contra materiais maciços. Na placa de drywall, essas buchas não encontram contenção lateral, deformam o gesso internamente e se soltam facilmente sob qualquer solicitação de peso ou vibração." },
  { tema: "Materiais e Obra", artigo: "como-fixar-chapa-de-drywall-paginacao-e-juntas-corretas",
    pergunta: "Posso usar pregos comuns para fixar placas de gesso?",
    resposta: "O uso de pregos é totalmente proibido em sistemas de gesso acartonado estruturados com perfis metálicos, pois o impacto do martelo esfarela o miolo de gesso e enfraquece a sustentação. Apenas parafusos autoperfurantes fosfatizados com cabeça trombeta possuem a rosca apropriada para perfurar e travar o sistema com segurança mecânica duradoura." },
  { tema: "Forros e Compra", artigo: "forro-de-drywall-tipos-vantagens-e-como-e-instalado",
    pergunta: "Qual a diferença entre forro drywall corrido e tabicado?",
    resposta: "O forro drywall corrido tem placas fixadas diretamente na estrutura e superfície contínua. O tabicado é uma variação de acabamento, que pode ser corrido ou removível, com perímetro formado por tabica. Por isso, a diferença real está no acabamento da borda e na base escolhida, e não em um sistema totalmente separado. Em custo e acesso às instalações, o que pesa é o sistema usado como base." },
  { tema: "Forros e Compra", artigo: "forro-de-drywall-tipos-vantagens-e-como-e-instalado",
    pergunta: "Forro de drywall aguenta lustre ou ventilador de teto?",
    resposta: "Depende do peso, do ponto de fixação e do projeto, e a resposta curta é que o forro não deve sustentar essas peças sozinho. Peças pesadas precisam de fixação independente na estrutura de cima, sem depender do perfil do forro. Antes de instalar, confirme com o fabricante do sistema qual carga ele admite e como ela deve ser distribuída, porque cada conjunto tem limites próprios." },
  { tema: "Forros e Compra", artigo: "como-comprar-drywall-o-que-conferir-antes-de-fechar-o-pedido",
    pergunta: "O que fazer se a chapa chegar danificada?",
    resposta: "Recuse a peça na entrega, registre a ocorrência no canhoto e avise o fornecedor antes de aceitar o restante do lote. Chapa molhada ou com sinais de dano não deve ir para a parede sem avaliação técnica, e a substituição costuma ser mais segura do que tentar aproveitá-la. Guarde fotos da embalagem e da peça, porque elas servem de prova caso a troca seja negada. Se houver dúvida sobre a peça, solicite avaliação por escrito de quem responde tecnicamente pela obra." },
];
