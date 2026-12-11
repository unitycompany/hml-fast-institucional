import {
  BuildingsIcon,
  ClockIcon,
  HardHatIcon,
  StorefrontIcon,
  WindowsLogoIcon,
  CurrencyCircleDollarIcon,
  FactoryIcon,
  HammerIcon,
  HouseLineIcon,
  KeyIcon,
  LeafIcon,
  PencilRulerIcon,
  ShieldCheckIcon,
  ThermometerIcon,
} from "@phosphor-icons/react/dist/ssr";
import { LINKS_GRUPO } from "@/components/layout/_data/menuPrincipal";
import { LOGOS, type ConteudoEmpresa } from "../_components/empresa/tipos";

/* Fontes: site fasthomes.com.br (home, /sobre, /casas, /projetos-personalizados: modelos, jornada em 5 etapas,
   até 150 dias, até 4× mais rápido, 150+ casas, 98% de satisfação, 10 anos de garantia, perguntas frequentes)
   e página Sobre deste site (Fast Obras para obras comerciais e corporativas).
   As fotos são de obras em Steel Frame do grupo, não dos modelos citados: não legendar foto com nome de modelo. */

const CATALOGO = `${LINKS_GRUPO.fastHomes}casas`;

export const FAST_HOMES: ConteudoEmpresa = {
  area: "fast_homes",
  marca: "Fast Homes & Build",
  logo: { src: "/ecosystem/logo-fasthomes.webp", largura: 120, altura: 64 },
  rotulo: "Casas e chalés em Steel Frame",
  titulo: "Projetos e obras em Steel Frame",
  lead: "A Fast Homes traz a experiência de mais de 26 anos da Fast Sistemas Construtivos com a construção a seco. Une arquitetura, engenharia e tecnologia construtiva para entregar casas e chalés em Steel Frame, de modelos prontos a projetos personalizados.",
  garantias: [
    "22 projetos no catálogo, de chalés a sobrados",
    "Obra até 4× mais rápida que a alvenaria convencional",
    "10 anos de garantia",
  ],
  imagem: { src: "/houses/casa-steel-frame-modelo-01.webp", alt: "Casa construída com Steel Frame" },
  selo: { titulo: "+150 casas entregues", texto: "pela Fast Homes" },
  acoes: [
    { label: "Ver catálogo de casas", href: CATALOGO, id: "fast_homes_hero_catalogo" },
    { label: "Acessar site da Fast Homes", href: LINKS_GRUPO.fastHomes, id: "fast_homes_hero_site" },
  ],
  numeros: [
    { valor: "+150", rotulo: "casas entregues" },
    { valor: "98%", rotulo: "de satisfação dos clientes" },
    { valor: "4×", rotulo: "mais rápido que a alvenaria convencional" },
    { valor: "10 anos", rotulo: "de garantia" },
  ],
  numerosFonte: "Números divulgados pela Fast Homes.",
  secoes: [
    {
      tipo: "cards",
      id: "modelos",
      rotulo: "Modelos",
      titulo: "Alguns modelos do catálogo",
      intro: "O catálogo tem 22 projetos prontos, de estúdios e chalés para aluguel de temporada a casas térreas e sobrados para morar.",
      colunas: 4,
      itens: [
        { titulo: "Chalé Magnólia", dados: ["44 m²", "1 quarto", "1 banheiro"], texto: "Chalé compacto de um quarto, uma opção para aluguel de temporada." },
        { titulo: "Casa Cerejeira", dados: ["80 m²", "2 quartos", "2 banheiros"], texto: "Casa de dois quartos e dois banheiros para morar." },
        { titulo: "Chalé Araucária", dados: ["85,47 m²", "1 quarto", "1 banheiro"], texto: "Chalé no formato A-frame." },
        { titulo: "Casa Mulungu", dados: ["183,87 m²", "4 quartos", "4 banheiros"], texto: "Sobrado de dois pavimentos com quatro quartos." },
        { titulo: "Estúdio Pequi", dados: ["38,4 m²", "1 quarto", "1 banheiro"], texto: "Estúdio térreo, compacto e funcional." },
        { titulo: "Estúdio Cambuí", dados: ["45,91 m²", "1 quarto", "1 banheiro"], texto: "Estúdio térreo de um quarto." },
        { titulo: "Chalé Umbu", dados: ["36,54 m²", "1 quarto", "1 banheiro"], texto: "Chalé térreo de um quarto." },
        { titulo: "Casa Manacá", dados: ["239 m²", "3 quartos", "4 banheiros"], texto: "Casa térrea ampla, com três quartos." },
      ],
      rodape: { label: "Ver todos os modelos", href: CATALOGO, id: "fast_homes_modelos_catalogo" },
    },
    {
      tipo: "cards",
      rotulo: "Tipos de projeto",
      titulo: "Do chalé à casa completa",
      itens: [
        {
          titulo: "Chalés e estúdios",
          texto: "Projetos compactos, ideais para aluguel de temporada ou para uma segunda casa.",
          imagem: { src: "/houses/casa-steel-frame-modelo-03.webp", alt: "Casa construída com Steel Frame" },
        },
        {
          titulo: "Casas térreas e sobrados",
          texto: "Casas para morar, a partir de 2 quartos, em um ou dois pavimentos.",
          imagem: { src: "/houses/casa-steel-frame-modelo-02.webp", alt: "Casa térrea construída com Steel Frame" },
        },
        {
          titulo: "Projeto personalizado",
          texto: "Projeto criado do zero pela equipe técnica ou o seu próprio projeto adaptado para Steel Frame.",
          imagem: { src: "/houses/casa-steel-frame-modelo-04.webp", alt: "Casa em Steel Frame em fase de acabamento" },
        },
      ],
    },
    {
      tipo: "etapas",
      rotulo: "Como funciona",
      titulo: "Sua jornada com a Fast Homes",
      intro: "Do modelo escolhido à casa pronta, com prazo médio de até 150 dias da fundação à finalização. O prazo pode variar conforme o porte do projeto e as condições da obra.",
      itens: [
        { icon: HouseLineIcon, titulo: "Escolha", texto: "Escolha um modelo do catálogo ou traga o seu projeto." },
        { icon: PencilRulerIcon, titulo: "Projeto", texto: "Engenheiros e arquitetos adaptam o projeto às suas necessidades." },
        { icon: FactoryIcon, titulo: "Fabricação", texto: "A estrutura é fabricada em ambiente controlado, com padrão rigoroso." },
        { icon: HammerIcon, titulo: "Montagem", texto: "Montagem rápida e limpa no local da obra." },
        { icon: KeyIcon, titulo: "Entrega", texto: "Você recebe a casa pronta para morar." },
      ],
    },
    {
      tipo: "icones",
      rotulo: "Por que Steel Frame",
      titulo: "Vantagens de construir com a Fast Homes",
      itens: [
        { icon: ClockIcon, titulo: "Rapidez", texto: "Obra até 4× mais rápida que a alvenaria convencional, mais previsível e dentro do prazo." },
        { icon: ThermometerIcon, titulo: "Conforto termoacústico", texto: "Ambientes mais silenciosos e com temperatura equilibrada o ano todo." },
        { icon: LeafIcon, titulo: "Sustentabilidade", texto: "Obra limpa, com menos desperdício e uso consciente de recursos." },
        { icon: ShieldCheckIcon, titulo: "Durabilidade", texto: "Estrutura eficiente, com manutenção mínima e 10 anos de garantia." },
        { icon: CurrencyCircleDollarIcon, titulo: "Economia", texto: "Redução de custos com materiais e mão de obra." },
      ],
    },
    {
      tipo: "icones",
      rotulo: "Parceiros",
      titulo: "Uma casa feita com o ecossistema Fast",
      intro: "A Fast Homes conta com as empresas do Grupo Fast e com parceiros como a Saint-Gobain, do material à mão de obra.",
      itens: [
        { icon: StorefrontIcon, logo: LOGOS.fast, titulo: "Fast Sistemas Construtivos", texto: "Materiais para construção a seco, de perfis e placas a isolamento e acabamentos.", href: "/fast-sistemas-construtivos", linkLabel: "Conhecer a Fast" },
        { icon: FactoryIcon, logo: LOGOS.maxSteel, titulo: "Max Steel", texto: "Fábrica de perfis de aço do grupo, com aço nacional.", href: "/max-steel", linkLabel: "Conhecer a Max Steel" },
        { icon: WindowsLogoIcon, titulo: "EcoFrame", texto: "Esquadrias para fechar a casa com conforto térmico e acústico.", href: LINKS_GRUPO.ecoFrame, linkLabel: "Conhecer a EcoFrame" },
        { icon: HardHatIcon, logo: LOGOS.steelConecta, titulo: "Steel Conecta", texto: "Rede de profissionais formados e certificados pela Fast.", href: "/steel-conecta", linkLabel: "Conhecer a Steel Conecta" },
        { icon: BuildingsIcon, logo: LOGOS.saintGobain, titulo: "Saint-Gobain", texto: "Uma das parceiras da Fast Homes." },
      ],
    },
    {
      tipo: "destaque",
      rotulo: "Projeto personalizado",
      titulo: "Já tem um projeto? A Fast Homes adapta",
      texto: "A equipe técnica adapta o seu projeto para Steel Frame mantendo o conceito arquitetônico original. Você cuida da ideia; a Fast Homes cuida da execução.",
      lista: [
        "Projeto adaptado pela engenharia e arquitetura da Fast Homes",
        "Eficiência estrutural do Steel Frame",
        "Conforto termoacústico e baixa manutenção",
      ],
      imagem: { src: "/others/obra-de-steel-frame.webp", alt: "Estrutura em Steel Frame durante uma obra" },
      acao: { label: "Conhecer o projeto personalizado", href: `${LINKS_GRUPO.fastHomes}projetos-personalizados`, id: "fast_homes_personalizado_site" },
    },
    {
      tipo: "destaque",
      rotulo: "Obras corporativas",
      titulo: "Obras comerciais e corporativas com a Fast Obras",
      texto: "Projetos de grande porte não aceitam imprevisto. A Fast Obras, do Grupo Fast, fornece material completo ou material com mão de obra para obras comerciais e corporativas, com segurança de fornecimento e padrão técnico do início ao fim.",
      imagem: { src: "/houses/casa-steel-frame-modelo-06.webp", alt: "Conjunto de casas construídas com Steel Frame" },
      acao: { label: "Falar sobre minha obra", href: "/contato/#contactForm", id: "fast_homes_corporativo_contato" },
      invertido: true,
    },
  ],
  cta: {
    titulo: "Quer construir sua casa em Steel Frame?",
    texto: "Veja o catálogo completo e fale com um especialista da Fast Homes, ou conte para a Fast sobre a sua obra.",
    acoes: [
      { label: "Ver catálogo de casas", href: CATALOGO, id: "fast_homes_cta_catalogo" },
      { label: "Falar sobre minha obra", href: "/contato/#contactForm", id: "fast_homes_cta_contato" },
    ],
  },
  faq: "/fast-homes-build",
  assinatura: true,
};
