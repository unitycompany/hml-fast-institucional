/**
 * Conteúdo editável pelo CMS FAST.
 *
 * `CAMPOS` é a lista de campos que o CMS mostra no painel (servida em /api/cms-campos); o valor
 * padrão de cada campo é o conteúdo atual do código. `montarConteudo` junta o que veio do CMS
 * com esses padrões: campo que ninguém alterou no CMS continua exatamente como no código.
 *
 * O site é estático: o conteúdo do CMS é lido na publicação. Quando alguém salva no CMS, o CMS
 * chama o deploy hook da Vercel e o site é publicado de novo (alguns minutos).
 *
 * Espanhol: os textos passam por t() nos componentes. Se a equipe preencher a versão em
 * espanhol no CMS, ela vale; senão, vale a tradução do código (i18n/es) do texto em português.
 *
 * Para tornar outra parte do site editável: acrescente o campo aqui, use-o pelo useConteudo()
 * no componente e clique em "Atualizar campos do site" no CMS.
 */
import { brandAsset } from "@/utils/publicAssets";
import { SECOES_FORMULARIOS } from "./formularios";

/* ---------- formato do schema (o mesmo que o CMS valida) ---------- */

type Foto = { media_id: number | null; url: string; alt: string };
type CampoBase = { key: string; label: string; help?: string; max?: number; translate?: boolean };
type CampoSimples =
  | (CampoBase & { type: "text" | "textarea" | "hidden"; default: string })
  | (CampoBase & { type: "image"; default: Foto })
  | (CampoBase & { type: "select"; options: { value: string; label: string }[]; default: string });
type SemPadrao<T> = T extends unknown ? Omit<T, "default"> & { default?: undefined } : never;
type CampoItem = SemPadrao<CampoSimples>;
type CampoLista = CampoBase & {
  type: "list"; /** lista de campos de um formulário (content/formularios.ts) */ form?: true; /** ordem das seções da página: só muda de lugar */ order?: true; item_label: string; item_title: string; max_items: number;
  fields: CampoItem[]; default: Record<string, unknown>[];
};
type Campo = CampoSimples | CampoLista;
type Secao = { key: string; label: string; help?: string; fields: Campo[] };

const texto = (key: string, label: string, valor: string, extra: Partial<CampoBase> = {}): Campo =>
  ({ key, label, type: "text", translate: true, default: valor, ...extra });
const paragrafo = (key: string, label: string, valor: string, extra: Partial<CampoBase> = {}): Campo =>
  ({ key, label, type: "textarea", translate: true, default: valor, ...extra });
const foto = (key: string, label: string, url: string, alt = "", help = ""): Campo =>
  ({ key, label, type: "image", help, default: { media_id: null, url, alt } });
const imagem = (url: string, alt = ""): Foto => ({ media_id: null, url, alt });

/* ---------- padrões (o conteúdo do código) ---------- */

/* Banners de 23/12/2026: arte de computador 2172×724 e de celular 1200×1800, na ordem das artes. */
export const BANNERS = [
  { imagem: imagem("/banners/banner-grupo-fast-desktop.webp"), imagem_mobile: imagem("/banners/banner-grupo-fast-mobile.webp"),
    alt: "O maior ecossistema de construção a seco do Brasil — Grupo Fast", link: "/sobre" },
  { imagem: imagem("/banners/banner-varejo-fast-desktop.webp"), imagem_mobile: imagem("/banners/banner-varejo-fast-mobile.webp"),
    alt: "Tudo para sua obra a seco — acesse a loja online", link: "https://shop.fastsistemasconstrutivos.com.br" },
  { imagem: imagem("/banners/banner-atacado-fast-desktop.webp"), imagem_mobile: imagem("/banners/banner-atacado-fast-mobile.webp"),
    alt: "Abasteça sua loja com o Atacado FAST", link: "/atacado" },
  { imagem: imagem("/banners/banner-max-steel-desktop.webp"), imagem_mobile: imagem("/banners/banner-max-steel-mobile.webp"),
    alt: "Max Steel: perfis para drywall e steel frame direto da fábrica", link: "/max-steel" },
  { imagem: imagem("/banners/banner-fast-homes-desktop.webp"), imagem_mobile: imagem("/banners/banner-fast-homes-mobile.webp"),
    alt: "Fast Homes: casas e chalés em steel frame", link: "/fast-homes-build" },
  { imagem: imagem("/banners/banner-fast-obras-desktop.webp"), imagem_mobile: imagem("/banners/banner-fast-obras-mobile.webp"),
    alt: "Fast Obras: projeto e gestão de obras corporativas", link: "https://www.fastobras.com.br/" },
  { imagem: imagem("/banners/banner-steel-conecta-desktop.webp"), imagem_mobile: imagem("/banners/banner-steel-conecta-mobile.webp"),
    alt: "Steel Conecta: execução de obras em steel frame", link: "/steel-conecta" },
  { imagem: imagem("/banners/banner-franquias-fast-desktop.webp"), imagem_mobile: imagem("/banners/banner-franquias-fast-mobile.webp"),
    alt: "Franquias do Grupo Fast: Fast Loja e Steel Conecta", link: "/virar-franqueado-fast" },
  { imagem: imagem("/banners/banner-ecoframe-desktop.webp"), imagem_mobile: imagem("/banners/banner-ecoframe-mobile.webp"),
    alt: "EcoFrame: esquadrias de PVC e portas internas", link: "https://esquadrias.fastsistemasconstrutivos.com.br/" },
  { imagem: imagem("/banners/banner-unity-company-desktop.webp"), imagem_mobile: imagem("/banners/banner-unity-company-mobile.webp"),
    alt: "Unity Company: marketing e geração de demanda do Grupo Fast", link: "/sobre" },
  { imagem: imagem("/banners/banner-logexpress-desktop.webp"), imagem_mobile: imagem("/banners/banner-logexpress-mobile.webp"),
    alt: "LogExpress: logística e transporte de materiais", link: "/sobre" },
  { imagem: imagem("/banners/banner-fast-import-desktop.webp"), imagem_mobile: imagem("/banners/banner-fast-import-mobile.webp"),
    alt: "Fast Import: importação para construção a seco", link: "/sobre" },
];

// Fotos dos produtos (fundo transparente), mostradas inteiras sobre fundo cinza-claro no card da Home.
const SERVICOS = [
  { id: "steel-frame", titulo: "Steel Frame", link: "/steel-frame/",
    descricao: "A evolução da obra. Construa até 4x mais rápido com estruturas de aço leve, sem desperdício e com alta resistência.",
    foto: imagem("/products/perfil-de-steel-frame.webp") },
  { id: "drywall", titulo: "Drywall", link: "/drywall/",
    descricao: "Paredes e forros com acabamento liso e perfeito. A solução ideal para reformar ou dividir ambientes com pouca sujeira.",
    foto: imagem("/products/placa-de-drywall.webp") },
  { id: "forros-acusticos", titulo: "Forros Acústicos", link: "/forros-acusticos/",
    descricao: "Design sofisticado que elimina o eco e o barulho. Une beleza e silêncio para escritórios, lojas e ambientes modernos.",
    foto: imagem("/products/forro-perfurado.webp") },
  { id: "acustica", titulo: "Acústica", link: "/acustica/",
    descricao: "Sua casa fresca e silenciosa. O 'recheio' indispensável da parede para bloquear temperaturas extremas e ruídos externos.",
    foto: imagem("/products/la-de-vidro.webp") },
  { id: "forros-removiveis", titulo: "Forros Removíveis", link: "/forros-removiveis/",
    descricao: "Praticidade total. Fáceis de instalar, limpar e dar manutenção. O melhor custo-benefício para comércios e áreas de serviço.",
    foto: imagem("/products/forro-mineral.webp") },
];

const PARCEIROS = [
  { file: "adfors.svg", nome: "Adfors", descricao: "Marca Saint-Gobain de telas e malhas de fibra de vidro para reforço de fachadas EIFS/ETICS." },
  { file: "brasilit.svg", nome: "Brasilit", descricao: "Marca Saint-Gobain líder em telhas de fibrocimento, caixas d'água e placas cimentícias." },
  { file: "ruffino.webp", nome: "Ruffino", descricao: "Fabricante brasileira especializada em pisos vinílicos, laminados e rodapés de alta qualidade." },
  { file: "ecophon.svg", nome: "Ecophon", descricao: "Marca Saint-Gobain especialista em forros acústicos para escolas, escritórios e hospitais." },
  { file: "isover.svg", nome: "Isover", descricao: "Marca Saint-Gobain líder mundial em lã de vidro para isolamento térmico e acústico." },
  { file: "placo.svg", nome: "Placo", descricao: "Marca Saint-Gobain nº 1 mundial em sistemas Drywall: chapas de gesso, paredes e forros." },
  { file: "quartzolit.svg", nome: "Quartzolit", descricao: "Marca Saint-Gobain especialista em argamassas colantes, rejuntes e impermeabilizantes." },
  { file: "tekbond.webp", nome: "Tekbond", descricao: "Fabricante brasileira de adesivos, selantes, espumas PU e soluções de fixação." },
  { file: "saint-gobain.webp", nome: "Saint-Gobain", descricao: "Grupo francês fundado em 1665, líder mundial em materiais de construção." },
].map(({ file, ...p }) => ({ ...p, logo: imagem(brandAsset(file), "Logo " + p.nome) }));

const CLIENTES = [
  ["Maracanã", "/brands/maracana.webp"], ["McDonald's", "/brands/mcdonald.svg"], ["Olimpíadas Rio 2016", "/brands/olimpiadas.svg"],
  ["Localiza", "/brands/localiza.svg"], ["Smart Fit", "/brands/smartfit.svg"], ["SESC", "/brands/sesc.svg"], ["Torra Torra", "/brands/torra.webp"],
].map(([nome, url]) => ({ nome, logo: imagem(url, "Logo " + nome) }));

const LINK_HELP = "Página do site (ex.: /drywall/) ou endereço completo começando com https://.";

// Ordem das partes da home (app/page.tsx). O banner do topo e o rodapé não mudam de lugar.
const ORDEM = [
  { secao: "faixa", nome: "Faixa que corre (suporte, menor preço, direto da fábrica)" },
  { secao: "caminhos", nome: "Por onde você quer começar?" },
  { secao: "sobre", nome: "Sobre a Fast (história e números)" },
  { secao: "ecossistema", nome: "Mapa do ecossistema Fast" },
  { secao: "servicos", nome: "Sistemas construtivos a seco (serviços)" },
  { secao: "loja", nome: "Tudo que você precisa a um clique (chamada da loja)" },
  { secao: "parceiros", nome: "A força das melhores marcas (parcerias)" },
  { secao: "faixa_loja", nome: "Tudo para sua obra em um só lugar (faixa vermelha)" },
  { secao: "clientes", nome: "Quem exige prazo e qualidade (clientes)" },
  { secao: "blog", nome: "Conhecimento que transforma a construção (blog)" },
] as const;
export type NomeSecao = (typeof ORDEM)[number]["secao"];

/* ---------- campos que o CMS mostra ---------- */

export const CAMPOS: { version: 1; sections: Secao[] } = {
  version: 1,
  sections: [
    {
      key: "ordem", label: "Ordem das seções", help: "A ordem em que as partes da página inicial aparecem. Vale também para a versão em espanhol.",
      fields: [{
        key: "secoes", label: "Seções da página inicial", type: "list", order: true, item_label: "Seção", item_title: "nome", max_items: ORDEM.length,
        help: "Arraste ou use as setas. O banner do topo é sempre o primeiro e o rodapé, o último.",
        fields: [{ key: "secao", label: "Nome interno", type: "hidden" }, { key: "nome", label: "Seção", type: "text" }],
        default: [...ORDEM],
      }],
    },
    {
      key: "banners", label: "Banners da home",
      help: "Carrossel do topo da home, na ordem em que aparecem. Use artes de 2172×724 no computador e 1200×1800 no celular.",
      fields: [{
        key: "itens", label: "Banners", type: "list", item_label: "Banner", item_title: "alt", max_items: 12,
        fields: [
          { key: "imagem", label: "Arte para computador", type: "image" },
          { key: "imagem_mobile", label: "Arte para celular", type: "image", help: "Opcional: sem ela, o celular mostra a arte de computador." },
          { key: "alt", label: "Descrição da arte", type: "text", translate: true, max: 160, help: "Lida por leitores de tela e pelo Google." },
          { key: "link", label: "Link ao clicar", type: "text", max: 300, help: LINK_HELP },
        ],
        default: BANNERS,
      }],
    },
    {
      key: "sobre", label: "Sobre a Fast", help: "Texto, foto e números da seção \"Sobre\" da home.",
      fields: [
        texto("titulo", "Título", "Há mais de 26 anos transformando a construção no Brasil", { max: 120 }),
        paragrafo("texto", "Texto", "Do aço ao acabamento: integramos toda a cadeia produtiva em um só lugar. A segurança de uma gigante com a agilidade que a sua obra precisa.", { max: 400 }),
        foto("foto", "Foto da seção (computador)", "/others/obra-steel-frame-equipe-desktop.webp", "Profissionais com capacete e projeto em mãos em uma obra de steel frame"),
        foto("foto_mobile", "Foto da seção (celular)", "/others/obra-steel-frame-equipe-mobile.webp", "Profissionais com capacete e projeto em mãos em uma obra de steel frame"),
        texto("numero1", "Número 1", "+ 1.5 Mi", { max: 20 }), texto("texto1", "Número 1: texto", "M² de placas distribuídos todo mês", { max: 80 }),
        texto("numero2", "Número 2", "+ 20.000", { max: 20 }), texto("texto2", "Número 2: texto", "Pedidos entregues por ano", { max: 80 }),
        texto("numero3", "Número 3", "+ 45", { max: 20 }), texto("texto3", "Número 3: texto", "Unidades em todo o Brasil", { max: 80 }),
        texto("numero4", "Número 4", "+26 anos", { max: 20 }), texto("texto4", "Número 4: texto", "De história e liderança de mercado", { max: 80 }),
      ],
    },
    {
      key: "parceiros", label: "Parcerias", help: "Marcas parceiras da seção \"A força das melhores marcas\". O título e o texto dessa seção ficam fixos no site (não mudam por aqui).",
      fields: [
        texto("titulo", "Título", "A Força das Melhores Marcas na Sua Obra", { max: 120 }),
        paragrafo("texto", "Texto", "Para entregar a melhor solução, nos unimos aos melhores. Do Drywall Placo às soluções Quartzolit, trazemos a tecnologia dos líderes mundiais para garantir segurança técnica e performance em projetos de qualquer porte", { max: 500 }),
        texto("segmento1", "Segmento 1", "Steel Frame e Light Steel Frame", { max: 60 }),
        texto("segmento2", "Segmento 2", "Drywall e Forros Modulares", { max: 60 }),
        texto("segmento3", "Segmento 3", "Isolamento Térmico e Acústico", { max: 60 }),
        texto("segmento4", "Segmento 4", "Fachadas (Siding e Cimentícia)", { max: 60 }),
        {
          key: "marcas", label: "Marcas parceiras", type: "list", item_label: "Marca", item_title: "nome", max_items: 30,
          fields: [
            { key: "nome", label: "Nome", type: "text", max: 60 },
            { key: "descricao", label: "Descrição", type: "textarea", translate: true, max: 200 },
            { key: "logo", label: "Logo", type: "image" },
          ],
          default: PARCEIROS,
        },
      ],
    },
    {
      key: "servicos", label: "Serviços", help: "Cartões do carrossel de serviços da home.",
      fields: [{
        key: "itens", label: "Serviços", type: "list", item_label: "Serviço", item_title: "titulo", max_items: 12,
        fields: [
          { key: "titulo", label: "Título", type: "text", translate: true, max: 60 },
          { key: "descricao", label: "Descrição", type: "textarea", translate: true, max: 240 },
          { key: "foto", label: "Foto", type: "image" },
          { key: "link", label: "Link", type: "text", max: 300, help: LINK_HELP },
          { key: "id", label: "Identificador", type: "hidden" },
        ],
        default: SERVICOS,
      }],
    },
    {
      key: "loja", label: "Chamada da loja online", help: "Faixa \"Tudo que você precisa a um clique de distância\".",
      fields: [
        texto("titulo", "Título", "Tudo que você precisa a um clique de distância", { max: 120 }),
        paragrafo("texto", "Texto", "Do parafuso ao Glasroc. Monte seu carrinho online e finalize o pedido direto no WhatsApp com nossos consultores. É mais rápido, seguro e sem erro técnico.", { max: 400 }),
        foto("foto", "Foto de fundo", "/others/loja-da-fast-internamente.webp"),
        texto("botao_contato", "Botão de contato", "Entrar em contato", { max: 40 }),
        texto("botao_loja", "Botão da loja", "Loja online", { max: 40 }),
        texto("link_loja", "Link da loja", "https://shop.fastsistemasconstrutivos.com.br", { translate: false, max: 300, help: "Endereço completo começando com https://." }),
      ],
    },
    {
      key: "clientes", label: "Clientes", help: "Logos da faixa \"Quem exige prazo e qualidade, escolhe a Fast.\"",
      fields: [
        texto("titulo", "Título", "Quem exige prazo e qualidade, escolhe a Fast.", { max: 120 }),
        {
          key: "lista", label: "Clientes", type: "list", item_label: "Cliente", item_title: "nome", max_items: 40,
          fields: [
            { key: "nome", label: "Nome", type: "text", max: 60 },
            { key: "logo", label: "Logo", type: "image" },
          ],
          default: CLIENTES,
        },
      ],
    },
    ...SECOES_FORMULARIOS,
  ],
};

/* ---------- junção do CMS com o código ---------- */

export type CmsPagina = { pt: Record<string, Record<string, unknown>>; es: Record<string, Record<string, unknown>> };
export type Idioma = "pt" | "es";
export type FotoPronta = { url: string; alt: string };
export type BannerPronto = { id: number; image: string; imageMobile: string; alt: string; redirectUrl: string };
export type ServicoPronto = { id: string; title: string; description: string; image: string; href: string };
export type MarcaPronta = { nome: string; descricao: string; logo: string };
export type Conteudo = {
  ordem: NomeSecao[];
  banners: BannerPronto[];
  sobre: Record<string, string> & { foto: FotoPronta; foto_mobile: FotoPronta };
  parceiros: Record<string, string>;
  marcas: MarcaPronta[];
  servicos: ServicoPronto[];
  loja: Record<string, string> & { foto: FotoPronta };
  clientes: Record<string, string>;
  logosClientes: { nome: string; logo: string }[];
};

const ehTexto = (v: unknown): v is string => typeof v === "string";
const ehObjeto = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function fotoPronta(valor: unknown, padrao: Foto): FotoPronta {
  if (ehObjeto(valor) && ehTexto(valor.url) && valor.url) return { url: valor.url, alt: ehTexto(valor.alt) && valor.alt ? valor.alt : padrao.alt };
  return { url: padrao.url, alt: ehObjeto(valor) && ehTexto(valor.alt) && valor.alt ? valor.alt : padrao.alt };
}

/** Texto: espanhol do CMS > português do CMS > padrão do código. O t() do componente traduz o resto. */
function textoPronto(pt: unknown, es: unknown, padrao: string, idioma: Idioma) {
  if (idioma === "es" && ehTexto(es) && es.trim()) return es;
  return ehTexto(pt) ? pt : padrao;
}

function secao(key: string, cms: CmsPagina | null, idioma: Idioma) {
  const sec = CAMPOS.sections.find((s) => s.key === key)!;
  const pt = ehObjeto(cms?.pt?.[key]) ? cms!.pt[key] : {};
  const es = ehObjeto(cms?.es?.[key]) ? cms!.es[key] : {};
  const saida: Record<string, unknown> = {};
  for (const campo of sec.fields) {
    if (campo.type === "image") saida[campo.key] = fotoPronta(pt[campo.key], campo.default);
    else if (campo.type !== "list") saida[campo.key] = textoPronto(pt[campo.key], es[campo.key], campo.default, idioma);
  }
  /** Itens de uma lista: a do CMS, quando existe (com o espanhol de cada item), senão a do código. */
  const lista = (campo: string) => {
    const def = sec.fields.find((f) => f.key === campo) as CampoLista;
    const doCms = Array.isArray(pt[campo]);
    const itens = (doCms ? (pt[campo] as unknown[]) : def.default).filter(ehObjeto);
    const tr = doCms && Array.isArray(es[campo]) ? (es[campo] as unknown[]) : [];
    return itens.map((item, i) => {
      const esItem = ehObjeto(tr[i]) ? tr[i] : {};
      return Object.fromEntries(def.fields.map((f) => [f.key,
        f.type === "image" ? fotoPronta(item[f.key], { media_id: null, url: "", alt: "" }) : textoPronto(item[f.key], esItem[f.key], "", idioma)]));
    }) as Record<string, string & FotoPronta>[];
  };
  return { saida, lista };
}

/** Link seguro: página do site ou endereço https. */
const linkSeguro = (v: string, padrao = "") => (/^\/[^/]/.test(v) || v === "/" || /^https:\/\/\S+$/.test(v) ? v : padrao);

/** Banner do CMS que ainda usa uma arte do código e está sem arte de celular: usa a do código para o mesmo link. */
const arteDeCelularPadrao = (imagemUrl: string, link: string) =>
  (imagemUrl.startsWith("/banners/") && BANNERS.find((b) => b.link === link)?.imagem_mobile.url) || "";

/** A ordem salva no CMS. Seção que falta nela (criada no código depois) entra logo após a anterior do código. */
function ordemDasSecoes(cms: CmsPagina | null): NomeSecao[] {
  const codigo = ORDEM.map((s) => s.secao);
  const salva = secao("ordem", cms, "pt").lista("secoes").map((s) => s.secao as string as NomeSecao);
  const ordem = [...new Set(salva)].filter((s) => codigo.includes(s));
  codigo.forEach((s, i) => {
    if (!ordem.includes(s)) ordem.splice(i ? ordem.indexOf(codigo[i - 1]) + 1 : 0, 0, s);
  });
  return ordem;
}

export function montarConteudo(cms: CmsPagina | null, idioma: Idioma): Conteudo {
  const banners = secao("banners", cms, idioma).lista("itens")
    .filter((b) => b.imagem?.url)
    .map((b, i) => ({ id: i, image: b.imagem.url, imageMobile: b.imagem_mobile?.url || arteDeCelularPadrao(b.imagem.url, b.link), alt: b.alt || b.imagem.alt || "", redirectUrl: linkSeguro(b.link, "/") }));
  const sobre = secao("sobre", cms, idioma);
  const parceiros = secao("parceiros", cms, idioma);
  const servicos = secao("servicos", cms, idioma).lista("itens")
    .filter((s) => s.titulo.trim())
    .map((s, i) => ({ id: s.id || `servico-${i}`, title: s.titulo, description: s.descricao, image: s.foto?.url ?? "", href: linkSeguro(s.link, "/") }));
  const loja = secao("loja", cms, idioma);
  const clientes = secao("clientes", cms, idioma);
  const lojaTextos = loja.saida as Conteudo["loja"];
  lojaTextos.link_loja = linkSeguro(lojaTextos.link_loja, "https://shop.fastsistemasconstrutivos.com.br");
  return {
    ordem: ordemDasSecoes(cms),
    banners: banners.length ? banners : montarBannersPadrao(),
    sobre: sobre.saida as Conteudo["sobre"],
    parceiros: parceiros.saida as Record<string, string>,
    marcas: parceiros.lista("marcas").filter((m) => m.nome.trim() && m.logo?.url).map((m) => ({ nome: m.nome, descricao: m.descricao, logo: m.logo.url })),
    servicos,
    loja: lojaTextos,
    clientes: clientes.saida as Record<string, string>,
    logosClientes: clientes.lista("lista").filter((c) => c.nome.trim() && c.logo?.url).map((c) => ({ nome: c.nome, logo: c.logo.url })),
  };
}

function montarBannersPadrao(): BannerPronto[] {
  return BANNERS.map((b, i) => ({ id: i, image: b.imagem.url, imageMobile: b.imagem_mobile.url, alt: b.alt, redirectUrl: b.link }));
}
