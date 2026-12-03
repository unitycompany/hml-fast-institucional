/* ──────────────────────────────────────────────────────────────────────────
   MENU PRINCIPAL — fonte única do cabeçalho (desktop), do menu do celular e
   dos links do ecossistema no rodapé.

   Regras:
   • Item com href vazio ("") NÃO aparece no site. Use isso para páginas que
     ainda não existem ou links externos que ainda não temos.
   • Todo item tem um `id` → vira data-cta no HTML e o evento `cta_click` no
     dataLayer (GTM). Não repita ids.
   • Textos em português; a tradução para espanhol fica em i18n/es/layout.ts.
   ────────────────────────────────────────────────────────────────────────── */
import type { IconSvg } from "@/components/icons/Icon";
import {
    BookOpenIcon,
    BooksIcon,
    BoatIcon,
    BriefcaseIcon,
    BuildingsIcon,
    FactoryIcon,
    HandshakeIcon,
    HardHatIcon,
    HeartIcon,
    HouseLineIcon,
    ImagesIcon,
    MegaphoneIcon,
    PackageIcon,
    ShoppingCartIcon,
    StorefrontIcon,
    TruckIcon,
    UsersThreeIcon,
    WindowsLogoIcon,
} from "@phosphor-icons/react/dist/ssr";

/* Links externos do Grupo Fast. PREENCHER os vazios (ficam ocultos até lá). */
export const LINKS_GRUPO = {
    lojaOnline: "https://shop.fastsistemasconstrutivos.com.br",
    franquias: "https://franquias.fastsistemasconstrutivos.com.br/",
    fastHomes: "https://www.fasthomes.com.br/",
    ecoFrame: "https://esquadrias.fastsistemasconstrutivos.com.br/",
    maxSteel: "",       // TODO: site da Max Steel
    steelConecta: "https://www.steelconecta.com.br", // franquia de mão de obra (mesmo link do card da Home)
    fastObras: "",      // TODO: site da Fast Obras
    logExpress: "",     // TODO: site da LogExpress
    unity: "",          // TODO: site da Unity Company
    fastImport: "",     // TODO: site da Fast Import
} as const;

/* Página interna de franquia: todo "Seja um Franqueado" do site leva para cá (com menu e rodapé do site).
   O site externo de franquias continua acessível pelos botões dentro dessa página e pelo Ecossistema. */
export const PAGINA_FRANQUEADO = "/virar-franqueado-fast";

export type MenuItem = {
    id: string;
    label: string;
    descricao?: string;
    href: string;
    icon?: IconSvg;
    colorKey?: string;
};

export type MenuEntrada = {
    id: string;
    label: string;
    /** link direto (sem submenu) */
    href?: string;
    /** submenu (painel cinza que abre embaixo do cabeçalho) */
    intro?: { titulo: string; texto: string };
    itens?: MenuItem[];
};

export const ehExterno = (href: string) => /^https?:\/\//.test(href);
export const visiveis = <T extends { href?: string }>(lista: T[]) => lista.filter((i) => !!i.href);

export const MENU_PRINCIPAL: MenuEntrada[] = [
    {
        id: "grupo",
        label: "O Grupo",
        intro: {
            titulo: "Grupo Fast",
            texto: "O maior ecossistema de construção a seco do Brasil: lojas, fábrica, distribuição, franquias e projetos.",
        },
        itens: [
            { id: "grupo_cultura", label: "Nossa Cultura", descricao: "O que nos move e como trabalhamos", href: "/sobre", icon: HeartIcon, colorKey: "#DC2626" },
            { id: "grupo_fast_sistemas", label: "Fast Sistemas Construtivos", descricao: "Varejo especialista em construção a seco", href: "/sobre", icon: StorefrontIcon, colorKey: "#B91C1C" },
            { id: "grupo_franquias", label: "Franquias Fast", descricao: "Fast Loja e Steel Conecta", href: PAGINA_FRANQUEADO, icon: HandshakeIcon, colorKey: "#0F766E" },
            { id: "grupo_max_steel", label: "Max Steel", descricao: "Fábrica de perfis para drywall e steel frame", href: LINKS_GRUPO.maxSteel, icon: FactoryIcon, colorKey: "#1D4ED8" },
            { id: "grupo_fast_homes_build", label: "Fast Homes & Build", descricao: "Casas, chalés e obras corporativas", href: LINKS_GRUPO.fastHomes, icon: HouseLineIcon, colorKey: "#15803D" },
        ],
    },
    {
        id: "solucoes",
        label: "Soluções",
        intro: {
            titulo: "Soluções",
            texto: "Do parafuso à casa completa: escolha como quer comprar ou construir.",
        },
        itens: [
            /* Textos do briefing de Soluções (Marketing, 01/12/2026) */
            { id: "sol_varejo", label: "Fast Varejo", descricao: "Ampla gama de produtos para obras em steel frame e drywall, além de complementos como pisos vinílicos, forros (PVC, acústicos, minerais, isopor), esquadrias, WPC e produtos da Saint-Gobain.", href: LINKS_GRUPO.lojaOnline /* TODO: página de Varejo (produtos com foco em steel frame e drywall) */, icon: ShoppingCartIcon, colorKey: "#DC2626" },
            { id: "sol_atacado", label: "Fast Atacado", descricao: "Atendimento para lojistas e construtoras.", href: "/atacado", icon: PackageIcon, colorKey: "#EA580C" },
            { id: "sol_fabrica", label: "Fábrica", descricao: "Fabricante de Steel Frame e drywall com aço nacional, normatizado e com certificado.", href: LINKS_GRUPO.maxSteel /* TODO: página da fábrica Max Steel; vazio = item oculto */, icon: FactoryIcon, colorKey: "#1D4ED8" },
            { id: "sol_projetos", label: "Projetos prontos e personalizados", descricao: "Catálogo com mais de 20 modelos de casas e chalés. Projetos personalizados feitos sob medida para cada cliente.", href: LINKS_GRUPO.fastHomes, icon: HouseLineIcon, colorKey: "#15803D" },
            { id: "sol_mao_de_obra", label: "Mão de Obra Qualificada", descricao: "Franqueados qualificados com nossos profissionais de engenharia e arquitetura para execução de obras em steel frame e reformas em drywall.", href: LINKS_GRUPO.steelConecta, icon: HardHatIcon, colorKey: "#CA8A04" },
        ],
    },
    { id: "cases", label: "Cases", href: "" /* TODO: criar a página /cases */ },
    { id: "lojas", label: "Nossas Lojas", href: "/lojas" },
    { id: "franqueado", label: "Seja um Franqueado", href: PAGINA_FRANQUEADO },
    { id: "biblioteca", label: "Blog", href: "/blog" }, // id antigo mantido (histórico do GTM)
    { id: "biblioteca_tecnica", label: "Biblioteca", href: "/biblioteca" },
];

/* Empresas do ecossistema (rodapé). Mesma lista da imagem do ecossistema.
   No rodapé, empresa sem link aparece como texto (sem clique) até o link ser preenchido. */
export const ECOSSISTEMA: MenuItem[] = [
    { id: "eco_fast_sistemas", label: "Fast Sistemas", href: "/sobre", icon: StorefrontIcon, colorKey: "#DC2626" },
    { id: "eco_atacado", label: "Fast Distribuição e Atacado", href: "/atacado", icon: PackageIcon, colorKey: "#EA580C" },
    { id: "eco_franquias", label: "Fast Franquias", href: LINKS_GRUPO.franquias, icon: HandshakeIcon, colorKey: "#0F766E" },
    { id: "eco_max_steel", label: "Max Steel", href: "https://www.maxsteel.ind.br/" /* só no rodapé, por enquanto */, icon: FactoryIcon, colorKey: "#1D4ED8" },
    { id: "eco_steel_conecta", label: "Steel Conecta", href: LINKS_GRUPO.steelConecta, icon: HardHatIcon, colorKey: "#CA8A04" },
    { id: "eco_fast_homes", label: "Fast Homes", href: LINKS_GRUPO.fastHomes, icon: HouseLineIcon, colorKey: "#15803D" },
    { id: "eco_fast_obras", label: "Fast Obras", href: LINKS_GRUPO.fastObras, icon: BuildingsIcon, colorKey: "#334155" },
    { id: "eco_ecoframe", label: "EcoFrame", href: LINKS_GRUPO.ecoFrame, icon: WindowsLogoIcon, colorKey: "#047857" },
    { id: "eco_logexpress", label: "LogExpress", href: LINKS_GRUPO.logExpress, icon: TruckIcon, colorKey: "#0369A1" },
    { id: "eco_fast_import", label: "Fast Import", href: LINKS_GRUPO.fastImport, icon: BoatIcon, colorKey: "#0E7490" },
    { id: "eco_unity", label: "Unity Company", href: LINKS_GRUPO.unity, icon: MegaphoneIcon, colorKey: "#7C3AED" },
    { id: "eco_paraguai", label: "Loja Fast Paraguai", href: "/es/tiendas", icon: StorefrontIcon, colorKey: "#0038A8" },
];

/* Institucional (rodapé): Fale Conosco e Trabalhe Conosco ficam aqui, não no menu. */
export const INSTITUCIONAL: MenuItem[] = [
    { id: "inst_fale_conosco", label: "Fale Conosco", href: "/contato", icon: BriefcaseIcon, colorKey: "#15803D" },
    { id: "inst_trabalhe_conosco", label: "Trabalhe Conosco", href: "" /* TODO: criar /trabalhe-conosco */, icon: UsersThreeIcon, colorKey: "#0F766E" },
    { id: "inst_lojas", label: "Nossas Lojas", href: "/lojas", icon: StorefrontIcon, colorKey: "#0D9488" },
    { id: "inst_biblioteca", label: "Blog", href: "/blog", icon: BooksIcon, colorKey: "#B45309" },
    { id: "inst_biblioteca_tecnica", label: "Biblioteca", href: "/biblioteca", icon: BookOpenIcon, colorKey: "#B45309" },
    { id: "inst_sobre", label: "Sobre a Fast", href: "/sobre", icon: BookOpenIcon, colorKey: "#14B8A6" },
    { id: "inst_cases", label: "Cases", href: "", icon: ImagesIcon, colorKey: "#64748B" },
];
