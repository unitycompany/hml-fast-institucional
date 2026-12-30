import {
  CertificateIcon,
  CubeIcon,
  FactoryIcon,
  GearSixIcon,
  HandshakeIcon,
  RulerIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@phosphor-icons/react/dist/ssr";
import { LINKS_GRUPO } from "@/components/layout/_data/menuPrincipal";
import type { ConteudoEmpresa } from "../_components/empresa/tipos";

/* Fontes: site maxsteel.ind.br (home e /sobre: primeira fábrica do RJ, aço CSN/ArcelorMittal com certificado
   da usina e ensaio do lote, FRAMECAD F325iT, Metalso, cálculo estrutural, Japeri/RJ, parceiros)
   e página Sobre deste site (perfis 100% normatizados, aço nacional).
   Não publicados lá: ano de fundação, capacidade, medidas dos perfis e normas específicas — não acrescentar. */

export const MAX_STEEL: ConteudoEmpresa = {
  area: "max_steel",
  marca: "Max Steel",
  logo: { src: "/ecosystem/logo-maxsteel.webp", largura: 896, altura: 293 },
  rotulo: "Indústria de aço leve",
  titulo: "Perfis de aço para construção a seco",
  lead: "A Max Steel é a indústria de aço leve do Grupo Fast e a primeira fábrica de perfis para Steel Frame e Drywall do Rio de Janeiro. Fabrica perfis metálicos 100% normatizados, com aço nacional, para os sistemas Drywall e Steel Frame.",
  garantias: [
    "Aço 100% nacional, da CSN e da ArcelorMittal",
    "Certificado da usina e ensaio técnico de cada lote",
    "Cálculo estrutural para Steel Frame a partir do seu projeto",
  ],
  imagem: { src: "/products/perfil-de-steel-frame-recorte.webp", alt: "Perfil metálico para Steel Frame", ajuste: "contain" },
  selo: { titulo: "Fábrica em Japeri/RJ", texto: "Indústria do Grupo Fast" },
  acoes: [
    { label: "Acessar site da Max Steel", href: LINKS_GRUPO.maxSteel, id: "max_steel_hero_site" },
    { label: "Ver perfis de Steel Frame", href: "/steel-frame/perfis", id: "max_steel_hero_perfis" },
  ],
  numeros: [
    { valor: "100%", rotulo: "aço nacional, sem uso de aço chinês" },
    { valor: "100%", rotulo: "dos perfis dentro das normas" },
    { valor: "2", rotulo: "linhas de perfis: Drywall e Steel Frame" },
    { valor: "+26", rotulo: "anos de experiência do Grupo Fast em construção a seco" },
  ],
  secoes: [
    {
      tipo: "cards",
      id: "perfis",
      rotulo: "Linhas de perfis",
      titulo: "Perfis para Drywall e para Steel Frame",
      intro: "Duas linhas de produção, cada uma com maquinário próprio, para atender da parede de Drywall à estrutura de uma casa em Steel Frame.",
      colunas: 2,
      itens: [
        {
          titulo: "Perfis para Drywall",
          texto: "Montantes, guias e perfis que compõem a estrutura de paredes, revestimentos e forros em Drywall, produzidos em maquinário Metalso.",
          imagem: { src: "/products/montante-drywall.webp", alt: "Montante para Drywall", ajuste: "contain" },
          href: "/drywall/perfis",
          linkLabel: "Ver perfis para Drywall",
        },
        {
          titulo: "Perfis para Steel Frame",
          texto: "Perfis de aço galvanizado para os elementos estruturais de obras em Steel Frame, produzidos com tecnologia FRAMECAD.",
          imagem: { src: "/products/montante-steel-frame.webp", alt: "Montante para Steel Frame", ajuste: "contain" },
          href: "/steel-frame/perfis",
          linkLabel: "Ver perfis para Steel Frame",
        },
      ],
    },
    {
      tipo: "cards",
      rotulo: "Aplicações",
      titulo: "Onde os perfis são usados",
      intro: "Os perfis são a estrutura dos sistemas de construção a seco: da divisória interna à fachada de uma casa.",
      itens: [
        {
          titulo: "Paredes de Drywall",
          texto: "Divisórias com placas Standard, RU e RF, estrutura de perfis e lã isolante para isolamento acústico.",
          imagem: { src: "/others/cenario-com-uso-de-parede-de-drywall-fast-sistemas-construtivos.webp", alt: "Ambiente com paredes de Drywall" },
          href: "/drywall/paredes",
          linkLabel: "Ver paredes de Drywall",
        },
        {
          titulo: "Sistemas Steel Frame",
          texto: "Estrutura em perfis com fechamento externo em placa Glasroc X, membrana hidrófuga, basecoat, malha e primer.",
          imagem: { src: "/others/obra-de-steel-frame.webp", alt: "Estrutura em Steel Frame durante uma obra" },
          href: "/steel-frame/sistemas",
          linkLabel: "Ver sistemas Steel Frame",
        },
        {
          titulo: "Fachadas em Steel Frame",
          texto: "Perfis galvanizados, placa Glasroc X e basecoat para fachadas, platibandas e revestimento externo.",
          imagem: { src: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp", alt: "Fachada em Steel Frame sendo fechada com placas Glasroc X" },
          href: "/steel-frame/fachadas",
          linkLabel: "Ver fachadas",
        },
      ],
    },
    {
      tipo: "etapas",
      clara: true,
      rotulo: "Do aço à obra",
      titulo: "Como os perfis Max Steel são feitos",
      intro: "Qualidade não se promete, se fabrica. A Max Steel controla cada etapa, da bobina de aço ao perfil que chega à obra.",
      itens: [
        { icon: ShieldCheckIcon, titulo: "Aço nacional", texto: "Aço da CSN e da ArcelorMittal. Todo lote chega com o certificado da usina e o ensaio técnico.", imagem: { src: "/max-steel/etapa-aco.webp", alt: "Bobinas de aço e perfis metálicos na fábrica" } },
        { icon: GearSixIcon, titulo: "Fabricação", texto: "Máquina F325iT FRAMECAD para Steel Frame e maquinário Metalso para Drywall, com cortes precisos.", imagem: { src: "/max-steel/etapa-fabricacao.webp", alt: "Máquina de fabricação de perfis de aço" } },
        { icon: RulerIcon, titulo: "Cálculo estrutural", texto: "Para Steel Frame, basta enviar o projeto de arquitetura: a Max Steel faz o cálculo estrutural.", imagem: { src: "/max-steel/etapa-calculo.webp", alt: "Equipe com o projeto em uma obra de Steel Frame" } },
        { icon: TruckIcon, titulo: "Chegada à obra", texto: "Os perfis chegam junto com os materiais da Fast Sistemas Construtivos, com a logística do grupo.", imagem: { src: "/max-steel/etapa-entrega.webp", alt: "Perfis de aço sendo carregados no caminhão" } },
      ],
    },
    {
      tipo: "icones",
      rotulo: "Diferenciais",
      titulo: "Por que escolher perfis Max Steel",
      itens: [
        { icon: CertificateIcon, titulo: "Perfis normatizados", texto: "Produção 100% dentro das normas, com aço rastreado lote a lote." },
        { icon: CubeIcon, titulo: "Precisão FRAMECAD", texto: "Tecnologia FRAMECAD para perfis de Steel Frame com precisão e eficiência." },
        { icon: HandshakeIcon, titulo: "Parcerias estratégicas", texto: "CSN, ArcelorMittal, Saint-Gobain e STO Brasil entre os parceiros da fábrica." },
        { icon: FactoryIcon, titulo: "Fábrica do Grupo Fast", texto: "Parte do maior ecossistema de construção a seco do Brasil, com lojas, distribuição e mão de obra." },
      ],
    },
    {
      tipo: "destaque",
      rotulo: "A fábrica",
      titulo: "Aqui qualidade vem de fábrica",
      texto: "A missão da Max Steel é entregar os projetos dentro do prazo, e a visão, promover o Steel Frame como alternativa à alvenaria tradicional. É lá que o Grupo Fast controla cada detalhe do que chega à obra.",
      lista: [
        "Primeira fábrica de perfis para Steel Frame e Drywall do Rio de Janeiro",
        "Aço 100% nacional, sem aço chinês",
        "Cálculo estrutural para projetos em Steel Frame",
        "Fábrica em Japeri/RJ",
      ],
      imagem: { src: "/others/timeline-fabrica.webp", alt: "Fábrica de perfis de aço do Grupo Fast" },
      acao: { label: "Acessar site da Max Steel", href: LINKS_GRUPO.maxSteel, id: "max_steel_fabrica_site" },
    },
  ],
  cta: {
    titulo: "Precisa de perfis ou de cálculo estrutural?",
    texto: "Peça um orçamento no site da Max Steel ou encontre perfis para Drywall e Steel Frame numa loja Fast.",
    acoes: [
      { label: "Solicitar orçamento", href: LINKS_GRUPO.maxSteel, id: "max_steel_cta_orcamento" },
      { label: "Encontrar uma loja", href: "/lojas", id: "max_steel_cta_lojas" },
    ],
  },
  faq: "/max-steel",
  assinatura: true,
};
