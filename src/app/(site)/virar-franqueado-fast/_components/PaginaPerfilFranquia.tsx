"use client";

/* Modelo das páginas de perfil da franquia ("Já sou empresário" e "Sou do setor").
   Conteúdo copiado das LPs oficiais (franquias.fastsistemasconstrutivos.com.br/empresario e /do-setor),
   no padrão visual do site institucional. As seções comuns ficam aqui; cada página passa só os textos
   que mudam por perfil (ver PerfilFranquia).
   Números e condições: manter IGUAIS aos das LPs e da Circular de Oferta de Franquia. */

import { useState } from "react";
import styled from "@emotion/styled";
import {
  ChartLineUpIcon,
  CheckIcon,
  MegaphoneIcon,
  PlayIcon,
  RocketLaunchIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import PublicImage from "@/components/ui/PublicImage";
import { trackCta } from "@/utils/cta";
import FormularioFranquia from "./FormularioFranquia";
import { useIdioma } from "@/i18n/useIdioma";
import { FRANQUIA_ES } from "../es";
import CarrosselMobile from "@/components/ui/CarrosselMobile";

/** Textos que mudam entre os perfis. O resto da página é igual nas duas LPs. */
export type PerfilFranquia = {
  /** usado nos ids de rastreamento (ex.: "empresario" -> franquia_empresario_hero) */
  slug: string;
  eyebrow: string;
  /** Texto em português (a tradução vem do dicionário FRANQUIA_ES) */
  titulo: string;
  /** Trecho do título em destaque (vermelho), se houver */
  destaque?: string;
  lead: string;
  ctaHero: string;
  investimentoTitulo: string;
  investimentoTexto: string;
  totalTexto: string;
  formTitulo: string;
  formTexto: string;
  /** enviados ao webhook e ao dataLayer — iguais aos da LP */
  variante: string;
  publico: string;
};

const VANTAGENS = [
  "Maior rede de franquias de Construção a Seco do Brasil, com mais de 45 unidades.",
  "1ª Franqueadora de Steel Frame e Drywall do Brasil associada à ABF, a Associação Brasileira de Franchising.",
  "Maior compradora de placas do Brasil: 1,5 milhão de m² comercializados por mês.",
  "Taxa de franquia atrativa: apenas R$ 55.000.",
  "Custos operacionais enxutos para maximizar o seu lucro, com equipe a partir de 3 pessoas.",
  "Na Fast, o retorno de investimento é mais vantajoso: 15 meses em média.",
  "Isenção de royalties e de fundo de propaganda nos 12 meses iniciais de operação.",
  "Oferecemos cursos, treinamentos e suporte completo para os franqueados Fast.",
];

const DIFERENCIAIS = [
  {
    icon: RocketLaunchIcon,
    titulo: "Retorno rápido",
    texto: "Com a Fast, você obtém retorno em até 18 meses, e casos de retorno em apenas 6 meses são comuns. Além disso, não cobramos royalties sobre o faturamento nos 12 meses iniciais: o lucro é todo seu.",
  },
  {
    icon: ChartLineUpIcon,
    titulo: "Invista no futuro da construção",
    texto: "O setor de construção civil no Brasil está em crescimento, demandando soluções modernas como Steel Frame e Drywall. Ao investir na Fast, você se posiciona à frente desse movimento, atendendo à urgência por rapidez e eficiência.",
  },
  {
    icon: UsersThreeIcon,
    titulo: "Foco no crescimento",
    texto: "Na Fast, oferecemos todo o suporte que você precisa para ter sucesso: capacitamos a sua equipe de vendedores e montadores e fornecemos treinamentos de gestão empresarial.",
  },
  {
    icon: MegaphoneIcon,
    titulo: "Marketing estratégico",
    texto: "O nosso marketing vai além da divulgação: educamos o público sobre Steel Frame, atraindo clientes e posicionando a sua unidade como referência no setor para garantir que a sua marca se destaque na região.",
  },
];

const INVESTIMENTO = [
  {
    titulo: "Taxa de franquia",
    valor: "R$ 55.000",
    pct: 18,
    texto: "O direito de uso da marca Fast na sua região e todo o treinamento inicial, pago uma única vez, na assinatura.",
    inclui: [
      "Treinamento inicial com Marcelo Germano, do EAG (Empresa Auto Gerenciável)",
      "Treinamento técnico com a equipe da Dama do Gesso",
      "Cessão de uso da marca com território definido",
      "Manuais de operação e acesso à central de suporte",
    ],
  },
  {
    titulo: "Estoque inicial",
    valor: "R$ 150.000",
    pct: 50,
    texto: "O mix de produtos que a loja precisa ter em mãos para vender desde o primeiro dia, comprado direto da fábrica.",
    inclui: [
      "Placas de Drywall e perfis de Steel Frame",
      "Linha acústica: lã de vidro, lã de rocha e lã de PET",
      "Forros, complementos e acessórios de fixação",
      "Compra direta das fábricas, no preço de maior comprador do país",
    ],
  },
  {
    titulo: "Implantação",
    valor: "R$ 50.000",
    prefixo: "a partir de",
    pct: 17,
    texto: "Tudo que transforma um ponto comercial em uma loja Fast reconhecível, a parte física da marca.",
    nota: "Pode variar conforme o tamanho da loja e o mix da sua região.",
    inclui: [
      "Fachada, letreiro e comunicação visual externa",
      "Projeto de layout interno e sinalização da loja",
      "Outdoor, banners e kit de materiais de divulgação",
      "Campanha de inauguração na sua região",
    ],
  },
  {
    titulo: "Capital de giro",
    valor: "R$ 45.000",
    pct: 15,
    texto: "A reserva que mantém a loja operando nos 4 primeiros meses, antes de o faturamento sustentar a própria operação.",
    inclui: [
      "Folha da equipe inicial, a partir de 3 pessoas",
      "Aluguel e contas fixas do ponto nos primeiros meses",
      "Recomposição do estoque conforme a venda gira",
      "Despesas administrativas: contador, sistema e tributos",
    ],
  },
];

const DEPOIMENTOS = [
  { id: "mRLSXcZW5SI", cidade: "Maringá, PR" },
  { id: "i2SHyUFMFJM", cidade: "Vacaria, RS" },
  { id: "jqeu6fEVX9M", cidade: "Recife, PE" },
  { id: "oqoQ2E6N6Ko", cidade: "Mauá, SP" },
];

const PARCEIROS = [
  { logo: "/brands/saint-gobain.webp", nome: "Saint-Gobain", texto: "Grupo francês fundado em 1665, líder mundial em materiais de construção." },
  { logo: "/brands/placo.svg", nome: "Placo", texto: "Marca Saint-Gobain nº 1 mundial em sistemas Drywall: chapas, paredes e forros." },
  { logo: "/brands/isover.svg", nome: "Isover", texto: "Líder mundial em lã de vidro para isolamento térmico e acústico." },
  { logo: "/brands/ecophon.svg", nome: "Ecophon", texto: "Forros acústicos para escolas, escritórios e hospitais." },
  { logo: "/brands/quartzolit.svg", nome: "Quartzolit", texto: "Argamassas colantes, rejuntes e impermeabilizantes." },
  { logo: "/brands/brasilit.svg", nome: "Brasilit", texto: "Telhas de fibrocimento, caixas d’água e placas cimentícias." },
  { logo: "/brands/adfors.svg", nome: "Adfors", texto: "Telas e malhas de fibra de vidro para reforço de fachadas." },
  { logo: "/brands/tekbond.webp", nome: "Tekbond", texto: "Adesivos, selantes, espumas PU e soluções de fixação." },
  { logo: "/brands/ruffino.webp", nome: "Ruffino", texto: "Pisos vinílicos, laminados e rodapés." },
];

const FAQ = [
  {
    p: "Qual o valor do investimento necessário?",
    r: "Taxa de franquia atrativa: apenas R$ 55.000, incluindo todos os treinamentos iniciais com o Marcelo Germano do EAG (Empresa Auto Gerenciável) e com a equipe da Dama do Gesso. Estoque inicial de R$ 150.000. Implantação de R$ 50.000, podendo variar conforme o tamanho da loja. Capital de giro de R$ 45.000, dimensionado para garantir a operação nos 4 primeiros meses. Custos operacionais enxutos para maximizar o seu lucro, com equipe a partir de 3 pessoas.",
  },
  {
    p: "Qual o tempo de retorno de investimento?",
    r: "O retorno do investimento na Fast é muito atrativo: o franqueado tem o retorno do seu investimento em 15 meses em média, e temos casos em que o retorno desse investimento aconteceu em apenas 6 meses.",
  },
  {
    p: "A Fast trabalha com aço certificado?",
    r: "A nossa planta nova de Steel Frame e Drywall é 100% normatizada, usando aço nacional CSN ou ArcelorMittal. Na Fast, não trabalhamos com aço chinês.",
  },
  {
    p: "Precisa ter mão de obra qualificada?",
    r: "Não, você não precisa ter mão de obra própria. Na Fast, incentivamos parcerias com montadores e gesseiros locais, facilitando a contratação de profissionais qualificados na sua região. Além disso, oferecemos treinamento gratuito e eventos exclusivos para esses parceiros, graças à nossa parceria com grandes indústrias. Cada franquia tem a liberdade de criar, junto com a nossa equipe, um calendário personalizado de eventos e ações, garantindo que você tenha acesso a uma mão de obra preparada e alinhada com o padrão de qualidade Fast.",
  },
  {
    p: "Em quanto tempo consigo montar minha unidade Fast Sistemas Construtivos?",
    r: "Você consegue montar a sua unidade Fast em cerca de 90 dias, mas há casos em que a inauguração ocorreu em apenas 60 dias, visto que a nossa estrutura é enxuta e eficiente, permitindo um investimento baixo e rápida inauguração.",
  },
];

/* ── Estilos ───────────────────────────────────────────── */

const Page = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  color: var(--color-dark);
  font-family: var(--font-body);

  & h1, & h2, & h3 {
    font-family: var(--font-display);
    font-weight: 600;
    margin: 0;
  }

  & p { margin: 0; }

  & .secao {
    width: 100%;
    padding: 88px 0;
    display: flex;
    flex-direction: column;
    gap: 40px;

    @media (max-width: 768px) {
      padding: 56px 0;
      gap: 28px;
    }
  }

  /* Faixa cinza de ponta a ponta (mesmo recurso das faixas de CTA do site) */
  & .secao--cinza {
    position: relative;
    isolation: isolate;

    &::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      background: var(--color-gray-surface, #f0f0f0);
      box-shadow: 0 0 0 100vmax var(--color-gray-surface, #f0f0f0);
      clip-path: inset(0 -100vmax);
    }
  }

  & .cabecalho {
    display: flex;
    flex-direction: column;
    gap: 14px;
    max-width: 720px;
  }

  /* Mantido por compatibilidade: cabeçalhos seguem alinhados à esquerda, como no resto do site */
  & .cabecalho--centro {}

  & .eyebrow {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--color-brand, #c71920);
  }

  & .titulo {
    font-size: clamp(28px, 3.4vw, 40px);
    line-height: 1.15;
    letter-spacing: -0.8px;
  }

  & .texto {
    font-size: 16px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  /* Botões no padrão do site */
  & .botao {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 12px 22px;
    border: 1px solid #050505;
    border-radius: 999px;
    background: #ffffff;
    color: #050505;
    font-size: 15px;
    font-weight: 500;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 180ms ease, color 180ms ease;

    &:hover { background: #050505; color: #ffffff; }
    &:focus-visible { outline: 2px solid #050505; outline-offset: 4px; }
  }

  /* Ação principal da página: preenchida; volta ao padrão branco no hover */
  & .botao--primario {
    background: #050505;
    color: #ffffff;

    &:hover { background: #ffffff; color: #050505; }
  }

  /* ── Hero ── */
  & .hero {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    align-items: center;
    gap: 64px;
    padding: var(--fast-top) 0 var(--fast-section-space);

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
      gap: 36px;
      padding: var(--fast-top) 0 var(--fast-section-space);
    }
  }

  & .hero__texto {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }

  & .hero__titulo {
    font-size: clamp(32px, 3.6vw, 48px);
    line-height: 1.1;
    letter-spacing: -1.2px;

    & em {
      font-style: normal;
      color: var(--color-brand, #c71920);
    }
  }

  & .hero__acoes {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-top: 6px;
  }

  & .hero__foto {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 3;
    margin: 0;
    overflow: hidden;
    border-radius: var(--radius-imagem);
    background: var(--color-gray-surface, #f0f0f0);

    & img { object-fit: cover; }
  }

  /* ── Vantagens ── */
  & .vantagens {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 40px;
    margin: 0;
    padding: 0;
    list-style: none;

    @media (max-width: 768px) { grid-template-columns: 1fr; }
  }

  & .vantagem {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    padding: 18px 0;
    border-top: 1px solid var(--color-border);
    font-size: 15px;
    line-height: 1.55;

    /* Celular (carrossel): cada vantagem vira um card */
    @media (max-width: 768px) {
      padding: 24px 30px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-card);
      background: var(--color-bg, #fff);
      font-size: 16px;
    }

    & svg {
      flex-shrink: 0;
      width: 18px;
      height: 18px;
      margin-top: 3px;
      color: var(--color-dark);
    }
  }

  /* ── Rede ── */
  & .rede {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 56px;
    align-items: center;

    @media (max-width: 900px) { grid-template-columns: 1fr; gap: 32px; }
  }

  & .numeros {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0;
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid var(--color-border);
    border-left: 1px solid var(--color-border);
  }

  & .numero {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 28px;
    border-right: 1px solid var(--color-border);
    border-bottom: 1px solid var(--color-border);

    & strong {
      font-family: var(--font-display);
      font-size: clamp(36px, 3.6vw, 48px);
      font-weight: 600;
      line-height: 1;
      letter-spacing: -1.2px;
    }

    & span { font-size: 14px; line-height: 1.45; color: var(--color-muted); }

    @media (max-width: 480px) { padding: 20px; }
  }

  /* ── Diferenciais ── */
  & .cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;

    @media (max-width: 768px) { grid-template-columns: 1fr; }
  }

  & .card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 32px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-bg, #fff);

    @media (max-width: 768px) { padding: 24px; }
  }

  & .card__icone {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    margin-bottom: 6px;
    border: 1px solid var(--color-border);
    border-radius: 999px;

    & svg { width: 20px; height: 20px; }
  }

  & .card__titulo { font-size: 21px; letter-spacing: -0.3px; }

  /* ── Investimento ── */
  & .barra {
    display: flex;
    width: 100%;
    height: 10px;
    overflow: hidden;
    border-radius: 999px;
    background: var(--color-border);

    & span { height: 100%; }
    & span:nth-of-type(1) { background: #050505; }
    & span:nth-of-type(2) { background: #c71920; }
    & span:nth-of-type(3) { background: #8a8a8a; }
    & span:nth-of-type(4) { background: #c9c9c9; }
  }

  & .legenda {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
    margin: 14px 0 0;
    padding: 0;
    list-style: none;
    font-size: 13px;
    color: var(--color-muted);

    & li { display: inline-flex; align-items: center; gap: 8px; }
    & i { width: 10px; height: 10px; border-radius: 999px; display: inline-block; }
    & li:nth-of-type(1) i { background: #050505; }
    & li:nth-of-type(2) i { background: #c71920; }
    & li:nth-of-type(3) i { background: #8a8a8a; }
    & li:nth-of-type(4) i { background: #c9c9c9; }
    & strong { color: var(--color-dark); font-weight: 600; }
  }

  & .parcelas {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;

    @media (max-width: 1100px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media (max-width: 640px) { grid-template-columns: 1fr; }
  }

  & .parcela {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 26px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-bg, #fff);
    transition:
      transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1),
      box-shadow 260ms cubic-bezier(0.2, 0.8, 0.2, 1),
      border-color 260ms ease;

    /* Faixa grafite no topo: cresce da esquerda ao passar o mouse / abrir */
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--btn-grafite, #2E3338);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 360ms cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    &:hover,
    &:focus-within,
    &:has(details[open]) {
      transform: translateY(-6px);
      border-color: #B9BEC3;
      box-shadow: 0 18px 36px -12px rgba(46, 51, 56, 0.28);

      &::before { transform: scaleX(1); }
      & .parcela__valor { color: var(--btn-grafite, #2E3338); }
    }

    &:active { transform: translateY(-3px) scale(0.99); }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
      &::before { transition: none; }
      &:hover, &:focus-within, &:has(details[open]), &:active { transform: none; }
    }
  }

  & .parcela__titulo { font-size: 14px; font-weight: 500; color: var(--color-muted); }

  & .parcela__valor {
    font-family: var(--font-display);
    font-size: 30px;
    font-weight: 600;
    letter-spacing: -0.8px;

    & small {
      display: block;
      font-family: var(--font-body);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.8px;
      text-transform: uppercase;
      color: var(--color-muted);
    }
  }

  & .parcela__texto { font-size: 14px; line-height: 1.55; color: var(--color-muted); }
  & .parcela__nota { font-size: 12px; line-height: 1.5; color: var(--color-muted); font-style: italic; }

  & .parcela details {
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px solid var(--color-border);
    font-size: 14px;

    /* Abre/fecha com altura animada (navegadores que suportam) */
    interpolate-size: allow-keywords;
    &::details-content {
      block-size: 0;
      overflow: hidden;
      transition: block-size 320ms cubic-bezier(0.2, 0.8, 0.2, 1), content-visibility 320ms allow-discrete;
    }
    &[open]::details-content { block-size: auto; }

    & summary {
      cursor: pointer;
      font-weight: 500;
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      user-select: none;
      &::-webkit-details-marker { display: none; }

      /* Botão "+" em bloco: gira e vira "×" grafite ao abrir */
      &::after {
        content: "+";
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border: 1px solid var(--color-border);
        border-radius: 8px;
        font-size: 18px;
        font-weight: 400;
        line-height: 1;
        color: var(--color-dark);
        background: #fff;
        transition: transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 200ms ease, color 200ms ease, border-color 200ms ease;
      }
      &:hover::after { border-color: var(--btn-grafite, #2E3338); }
      &:focus-visible { outline: 2px solid var(--color-dark); outline-offset: 4px; border-radius: 4px; }
    }
    &[open] summary::after {
      transform: rotate(45deg);
      background: var(--btn-grafite, #2E3338);
      border-color: var(--btn-grafite, #2E3338);
      color: #fff;
    }

    & ul {
      margin: 12px 0 0;
      padding-left: 18px;
      display: grid;
      gap: 8px;
      color: var(--color-muted);
      line-height: 1.5;
    }

    /* Itens entram em sequência */
    &[open] li {
      animation: parcela-item 360ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
    }
    &[open] li:nth-of-type(2) { animation-delay: 50ms; }
    &[open] li:nth-of-type(3) { animation-delay: 100ms; }
    &[open] li:nth-of-type(4) { animation-delay: 150ms; }
    &[open] li:nth-of-type(5) { animation-delay: 200ms; }
    &[open] li:nth-of-type(6) { animation-delay: 250ms; }

    @keyframes parcela-item {
      from { opacity: 0; transform: translateY(-6px); }
      to { opacity: 1; transform: none; }
    }

    @media (prefers-reduced-motion: reduce) {
      &::details-content { transition: none; }
      & summary::after { transition: none; }
      &[open] li { animation: none; }
    }
  }

  & .total {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 40px;
    align-items: center;
    padding: 32px;
    border-radius: var(--radius-card);
    background: var(--color-bg, #fff);
    border: 1px solid var(--color-dark);

    @media (max-width: 768px) { grid-template-columns: 1fr; gap: 16px; padding: 24px; }
  }

  & .total__rotulo {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  & .total__valor {
    font-family: var(--font-display);
    font-size: clamp(36px, 4vw, 48px);
    font-weight: 600;
    letter-spacing: -1.2px;
  }

  & .observacoes {
    display: grid;
    gap: 8px;
    font-size: 13px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  /* ── Depoimentos ── */
  & .videos {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;

    @media (max-width: 640px) { grid-template-columns: 1fr; gap: 16px; }
  }

  & .video { margin: 0; }

  /* Depoimentos no PC: 3 vídeos por vez no carrossel (2 em telas médias) */
  @media (min-width: 769px) {
    & .carrossel-sempre > .videos > * { flex-basis: calc((100% - 32px) / 3); }
  }
  @media (min-width: 769px) and (max-width: 1100px) {
    & .carrossel-sempre > .videos > * { flex-basis: calc((100% - 16px) / 2); }
  }

  & .video__quadro {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: var(--radius-card);
    background: #050505;

    & iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
    }
  }

  & .video__capa {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    background: #050505;
    cursor: pointer;
    text-align: left;

    & img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 400ms ease;
    }

    /* Degradê só na base, para a legenda ficar legível sem escurecer o rosto */
    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.25) 38%, rgba(0, 0, 0, 0) 60%);
    }

    &:hover img { transform: scale(1.03); }
    &:focus-visible { outline: 2px solid #050505; outline-offset: 4px; }
  }

  & .video__rodape {
    position: absolute;
    left: 24px;
    right: 24px;
    bottom: 22px;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    color: #ffffff;

    @media (max-width: 640px) { left: 16px; right: 16px; bottom: 16px; }
  }

  & .video__legenda {
    display: flex;
    flex-direction: column;
    gap: 2px;

    & strong { font-size: 17px; font-weight: 600; }
    & span { font-size: 13px; opacity: 0.8; }
  }

  /* Etiqueta no canto de cima */
  & .video__etiqueta {
    position: absolute;
    top: 16px;
    left: 16px;
    z-index: 1;
    padding: 5px 10px;
    border-radius: 6px;
    background: rgba(0, 0, 0, 0.55);
    backdrop-filter: blur(6px);
    color: #ffffff;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  /* Play redondo no canto de baixo (não cobre o rosto de quem fala) */
  & .video__play {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.95);
    color: var(--btn-grafite, #2E3338);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
    transition: background-color 200ms ease, color 200ms ease, transform 200ms ease;

    & svg { width: 20px; height: 20px; margin-left: 2px; }

    @media (max-width: 640px) { width: 46px; height: 46px; }
  }

  & .video__capa:hover .video__play,
  & .video__capa:focus-visible .video__play {
    background: var(--btn-grafite, #2E3338);
    color: #ffffff;
    transform: scale(1.08);
  }

  /* ── Credibilidade ── */
  & .credibilidade {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px;

    @media (max-width: 900px) { grid-template-columns: 1fr; }
  }

  & .destaque {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 32px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-bg, #fff);

    & h3 { font-size: 19px; line-height: 1.35; }
  }

  /* ── Parceiros ── */
  & .parceiros {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;

    @media (max-width: 900px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media (max-width: 560px) { grid-template-columns: 1fr; }
  }

  & .parceiro {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 24px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-bg, #fff);

    & .parceiro__logo {
      display: flex;
      align-items: center;
      height: 48px;
    }

    & img {
      max-height: 40px;
      width: auto;
      max-width: 132px;
      object-fit: contain;
    }

    & p { font-size: 14px; line-height: 1.5; color: var(--color-muted); }
  }

  /* ── Chamada ── */
  & .chamada {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 24px 40px;
    padding: 48px 0;

    & .titulo { max-width: 640px; font-size: clamp(24px, 2.4vw, 30px); }

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: flex-start;
      padding: 36px 0;
    }
  }

  /* ── FAQ ── */
  & .faq {
    width: 100%;
    max-width: 880px;
    border-top: 1px solid var(--color-border);

    & details { border-bottom: 1px solid var(--color-border); }

    & summary {
      display: flex;
      justify-content: space-between;
      gap: 24px;
      padding: 22px 0;
      cursor: pointer;
      list-style: none;
      font-size: 17px;
      font-weight: 500;
      &::-webkit-details-marker { display: none; }
      &::after { content: "+"; font-weight: 400; font-size: 20px; line-height: 1; }
    }
    & details[open] summary::after { content: "−"; }
    & details p { padding: 0 0 24px; font-size: 15px; line-height: 1.65; color: var(--color-muted); }
  }

  /* ── Formulário ── */
  & .contato {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    gap: 56px;
    align-items: start;

    @media (max-width: 900px) { grid-template-columns: 1fr; gap: 32px; }
  }

  & .contato__lista {
    display: grid;
    gap: 14px;
    margin: 8px 0 0;
    padding: 0;
    list-style: none;

    & li { display: flex; gap: 12px; font-size: 15px; line-height: 1.5; }
    & svg { flex-shrink: 0; width: 18px; height: 18px; margin-top: 2px; color: var(--color-dark); }
  }

  & .form {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    padding: 32px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-bg, #fff);

    @media (max-width: 640px) { grid-template-columns: 1fr; padding: 24px; }
  }

  & .form__campo {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;

    & input, & select, & textarea {
      width: 100%;
      min-height: 46px;
      padding: 0 14px;
      border: 1px solid var(--color-border);
      border-radius: 10px;
      background: var(--color-bg, #fff);
      color: var(--color-dark);
      font: inherit;
      font-size: 15px;
      font-weight: 400;

      &:focus { outline: none; border-color: var(--color-dark); }
      &[aria-invalid="true"] { border-color: #c71920; }
    }
    & textarea { padding: 12px 14px; }
  }

  & .form__campo--largo { grid-column: 1 / -1; }

  & .form__consentimento {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 13px;
    line-height: 1.5;
    color: var(--color-muted);

    & input { margin-top: 3px; accent-color: #050505; }
  }

  & .form__erro { display: block; font-size: 12px; font-weight: 400; color: #c71920; }

  & .form__enviar {
    min-height: 48px;
    border: 1px solid #050505;
    border-radius: 999px;
    background: #050505;
    color: #ffffff;
    font: inherit;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 180ms ease, color 180ms ease;

    &:hover:not(:disabled) { background: #ffffff; color: #050505; }
    &:disabled { opacity: 0.6; cursor: wait; }
  }

  & .form__nota {
    font-size: 12px;
    line-height: 1.5;
    color: var(--color-muted);
    & a { color: inherit; text-decoration: underline; }
  }

  & .aviso {
    padding: 40px 0 72px;
    max-width: 760px;
    font-size: 12px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  @media (prefers-reduced-motion: reduce) {
    & .botao, & .video__play, & .video__capa img, & .form__enviar { transition: none; }
  }
`;

/* ── Componentes ───────────────────────────────────────── */

function Video({ id, cidade, t }: { id: string; cidade: string; t: (pt: string) => string }) {
  const [tocando, setTocando] = useState(false);
  return (
    <figure className="video">
      <div className="video__quadro">
        {tocando ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={`${t("Depoimento do franqueado de")} ${cidade}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video__capa"
            aria-label={`${t("Assistir ao depoimento do franqueado de")} ${cidade}`}
            onClick={() => {
              trackCta(`franquia_video_${id}`, `https://www.youtube.com/watch?v=${id}`, "franquia_depoimentos", cidade);
              setTocando(true);
            }}
          >
            {/* Miniatura em alta resolução (1280x720): sem faixas pretas e sem borrar */}
            <img
              src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.src.includes("hqdefault")) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
              }}
            />
            <span className="video__rodape" aria-hidden="true">
              <span className="video__legenda">
                <strong>{cidade}</strong>
                <span>{t("Franqueado Fast")}</span>
              </span>
              <span className="video__play"><PlayIcon weight="fill" /></span>
            </span>
            <span className="video__etiqueta" aria-hidden="true">{t("Depoimento")}</span>
          </button>
        )}
      </div>
    </figure>
  );
}

/* Título com um trecho em destaque (ex.: "a partir de 6 meses"), traduzido inteiro. */
function TituloComDestaque({ texto, destaque }: { texto: string; destaque?: string }) {
  if (!destaque) return <>{texto}</>;
  const i = texto.indexOf(destaque);
  if (i === -1) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <em>{destaque}</em>
      {texto.slice(i + destaque.length)}
    </>
  );
}

export default function PaginaPerfilFranquia({ perfil }: { perfil: PerfilFranquia }) {
  const { t } = useIdioma(FRANQUIA_ES);
  const irParaFormulario = (id: string, label: string) => () =>
    trackCta(id, "#formulario-franquia", `franquia_${perfil.slug}`, label);

  return (
    <Page>
      {/* Topo */}
      <section className="hero" aria-labelledby="perfil-titulo">
        <div className="hero__texto">
          <span className="eyebrow">{t(perfil.eyebrow)}</span>
          <h1 className="hero__titulo" id="perfil-titulo">
            <TituloComDestaque texto={t(perfil.titulo)} destaque={perfil.destaque ? t(perfil.destaque) : undefined} />
          </h1>
          <p className="texto fast-lead">{t(perfil.lead)}</p>
          <div className="hero__acoes">
            <a className="botao botao--primario" href="#formulario-franquia" onClick={irParaFormulario(`franquia_${perfil.slug}_hero`, perfil.ctaHero)}>
              {t(perfil.ctaHero)}
            </a>
            <a className="botao" href="#investimento">{t("Como o investimento se divide")}</a>
          </div>
        </div>
        <figure className="hero__foto">
          <PublicImage
            src="/franchising/fachada-de-uma-franquia-da-fast-sistemas-construtivos.webp"
            alt={t("Fachada de uma loja Fast Sistemas Construtivos, com sinalização de Drywall, Steel Frame e Acústica")}
            fill
            sizes="(max-width: 900px) 100vw, 560px"
            loading="eager"
          />
        </figure>
      </section>

      {/* Nossa franquia */}
      <section className="secao secao--cinza" aria-labelledby="nossa-franquia">
        <div className="cabecalho">
          <span className="eyebrow">{t("Nossa Franquia Fast")}</span>
          <h2 className="titulo fast-section-title" id="nossa-franquia">
            {t("Torne-se um Franqueado Fast agora e garanta 12 meses sem taxas de royalties e fundo de propaganda")}
          </h2>
          <p className="texto">
            {t("Se você está buscando uma oportunidade de negócio com retorno rápido, a Franquia Fast é a escolha certa para você. Oferecemos uma das melhores condições do mercado, com retorno de investimento a partir de 6 meses.")}
          </p>
        </div>
        <CarrosselMobile as="ul" className="vantagens">
          {VANTAGENS.map((v) => (
            <li key={v} className="vantagem"><CheckIcon aria-hidden="true" />{t(v)}</li>
          ))}
        </CarrosselMobile>
      </section>

      {/* Rede */}
      <section className="secao rede" aria-labelledby="maior-rede">
        <div className="cabecalho">
          <h2 className="titulo fast-section-title" id="maior-rede">{t("A maior rede de Steel Frame e Drywall do Brasil")}</h2>
          <p className="texto">
            {t("No competitivo setor da construção civil, a Fast se destaca com mais de 26 anos de expertise, oferecendo um modelo de negócio inovador que permite um rápido retorno sobre o investimento.")}
          </p>
          <p className="texto">
            {t("Como distribuidores das maiores fábricas do Brasil, garantimos um volume significativo de vendas de placas de Drywall.")}
          </p>
        </div>
        <ul className="numeros" aria-label={t("A rede Fast em números")}>
          <li className="numero"><strong>+45</strong><span>{t("franquias em operação no Brasil")}</span></li>
          <li className="numero"><strong>25</strong><span>{t("anos de expertise em construção a seco")}</span></li>
          <li className="numero"><strong>{t("1,5 mi")}</strong><span>{t("de m² de placas comercializados por mês")}</span></li>
          <li className="numero"><strong>15</strong><span>{t("meses de payback médio")}</span></li>
        </ul>
      </section>

      {/* Diferenciais */}
      <section className="secao secao--cinza" aria-labelledby="por-que-fast">
        <div className="cabecalho cabecalho--centro">
          <span className="eyebrow">{t("Diferenciais")}</span>
          <h2 className="titulo fast-section-title" id="por-que-fast">{t("Por que a Fast")}</h2>
        </div>
        <CarrosselMobile className="cards">
          {DIFERENCIAIS.map(({ icon: Icone, titulo, texto }) => (
            <article key={titulo} className="card">
              <span className="card__icone" aria-hidden="true"><Icone /></span>
              <h3 className="card__titulo">{t(titulo)}</h3>
              <p className="texto">{t(texto)}</p>
            </article>
          ))}
        </CarrosselMobile>
      </section>

      {/* Investimento */}
      <section className="secao" id="investimento" aria-labelledby="investimento-titulo">
        <div className="cabecalho cabecalho--centro">
          <span className="eyebrow">{t("Investimento")}</span>
          <h2 className="titulo fast-section-title" id="investimento-titulo">{t(perfil.investimentoTitulo)}</h2>
          <p className="texto">{t(perfil.investimentoTexto)}</p>
        </div>

        <div>
          <div className="barra" role="img" aria-label={t("Divisão do investimento: taxa de franquia 18%, estoque inicial 50%, implantação 17%, capital de giro 15%")}>
            {INVESTIMENTO.map((p) => <span key={p.titulo} style={{ width: `${p.pct}%` }} />)}
          </div>
          <ul className="legenda" aria-hidden="true">
            {INVESTIMENTO.map((p) => <li key={p.titulo}><i />{t(p.titulo)} <strong>{p.pct}%</strong></li>)}
          </ul>
        </div>

        <CarrosselMobile className="parcelas">
          {INVESTIMENTO.map((p) => (
            <article key={p.titulo} className="parcela">
              <h3 className="parcela__titulo">{t(p.titulo)}</h3>
              <p className="parcela__valor">
                {p.prefixo ? <small>{t(p.prefixo)}</small> : null}
                {p.valor}
              </p>
              <p className="parcela__texto">{t(p.texto)}</p>
              {p.nota ? <p className="parcela__nota">{t(p.nota)}</p> : null}
              <details>
                <summary>{t("O que está incluso")}</summary>
                <ul>{p.inclui.map((i) => <li key={i}>{t(i)}</li>)}</ul>
              </details>
            </article>
          ))}
        </CarrosselMobile>

        <div className="total">
          <div>
            <p className="total__rotulo">{t("Investimento inicial total")}</p>
            <p className="total__valor">R$ 300.000</p>
          </div>
          <p className="texto">{t(perfil.totalTexto)}</p>
        </div>

        <div className="observacoes">
          <p>
            {t("Isenção de royalties e de fundo de propaganda nos 12 primeiros meses de operação. A partir do 13º mês, royalties e fundo de propaganda conforme a Circular de Oferta de Franquia.")}
          </p>
          <p>
            {t("Os valores acima não incluem aluguel, luvas, caução nem reforma estrutural do ponto comercial, que variam por cidade. As condições completas e definitivas constam da Circular de Oferta de Franquia.")}
          </p>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="secao secao--cinza" aria-labelledby="depoimentos">
        <div className="cabecalho cabecalho--centro">
          <span className="eyebrow">{t("Quem já abriu")}</span>
          <h2 className="titulo fast-section-title" id="depoimentos">{t("Depoimentos dos nossos Franqueados Fast")}</h2>
          <p className="texto">{t("Franqueados em operação, no canal oficial da rede. Sem ator e sem roteiro nosso.")}</p>
        </div>
        <CarrosselMobile className="videos" tambemNoPc>
          {DEPOIMENTOS.map((d) => <Video key={d.id} {...d} t={t} />)}
        </CarrosselMobile>
      </section>

      {/* Credibilidade */}
      <section className="secao" aria-labelledby="credibilidade">
        <div className="cabecalho">
          <span className="eyebrow">{t("Credibilidade")}</span>
          <h2 className="titulo fast-section-title" id="credibilidade">{t("Por que a rede é levada a sério")}</h2>
        </div>
        <div className="credibilidade">
          <p className="texto">
            {t("Somos a 1ª Franqueadora de Steel Frame e Drywall do Brasil associada à ABF, a Associação Brasileira de Franchising. Com mais de 26 anos de expertise, a Fast desenvolveu uma metodologia de trabalho baseada nos 4 pilares do sucesso do empreendedor, em que o empresário tem todo o apoio e o treinamento necessário para ter um negócio sólido.")}
          </p>
          <div className="destaque">
            <h3>{t("Homenagem da Saint-Gobain pelo nosso significativo desempenho de compras")}</h3>
            <p className="texto">
              {t("É com grande orgulho que recebemos uma homenagem da Saint-Gobain, reconhecendo nosso desempenho no mercado e nossas soluções inovadoras voltadas para construções leves e sustentáveis. Esta parceria tem sido fundamental na oferta de produtos de alta qualidade, e esse reconhecimento reafirma o nosso compromisso com a excelência e o futuro da construção.")}
            </p>
          </div>
        </div>
      </section>

      {/* Parceiros */}
      <section className="secao" aria-labelledby="parceiros">
        <div className="cabecalho cabecalho--centro">
          <span className="eyebrow">{t("O que você distribui")}</span>
          <h2 className="titulo fast-section-title" id="parceiros">{t("Nossos parceiros")}</h2>
          <p className="texto">
            {t("Os nossos parceiros desempenham um papel crucial para o nosso sucesso, trazendo inovação para a construção civil e, juntos, formamos uma rede de colaboração que fortalece o nosso compromisso com a qualidade, a sustentabilidade e a excelência.")}
          </p>
        </div>
        <CarrosselMobile as="ul" className="parceiros">
          {PARCEIROS.map((p) => (
            <li key={p.nome} className="parceiro">
              <span className="parceiro__logo">
                <img src={p.logo} alt={`Logo ${p.nome}`} loading="lazy" decoding="async" />
              </span>
              <p>{t(p.texto)}</p>
            </li>
          ))}
        </CarrosselMobile>
      </section>

      {/* Chamada */}
      <section className="secao secao--cinza chamada" aria-labelledby="chamada">
        <h2 className="titulo fast-section-title" id="chamada">{t("Não perca o seu tempo, venha ser um Franqueado Fast também!")}</h2>
        <a className="botao" href="#formulario-franquia" onClick={irParaFormulario(`franquia_${perfil.slug}_chamada`, "Quero ser franqueado")}>
          {t("Quero ser franqueado")}
        </a>
      </section>

      {/* FAQ */}
      <section className="secao" aria-labelledby="faq">
        <div className="cabecalho cabecalho--centro">
          <span className="eyebrow">{t("Dúvidas")}</span>
          <h2 className="titulo fast-section-title" id="faq">{t("Perguntas frequentes")}</h2>
          <p className="texto">{t("O que todo candidato pergunta antes de avançar.")}</p>
        </div>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.p}>
              <summary>{t(f.p)}</summary>
              <p>{t(f.r)}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Formulário */}
      <section className="secao secao--cinza contato" id="formulario-franquia" aria-labelledby="cidade-disponivel">
        <div className="cabecalho">
          <h2 className="titulo fast-section-title" id="cidade-disponivel">{t(perfil.formTitulo)}</h2>
          <p className="texto">{t(perfil.formTexto)}</p>
          <ul className="contato__lista">
            <li><CheckIcon aria-hidden="true" />{t("Retorno de um consultor de expansão em até 1 dia útil.")}</li>
            <li><CheckIcon aria-hidden="true" />{t("Checagem de disponibilidade de território na sua cidade.")}</li>
            <li><CheckIcon aria-hidden="true" />{t("Sem compromisso. Seus dados não são compartilhados com terceiros.")}</li>
          </ul>
        </div>
        <FormularioFranquia variante={perfil.variante} publico={perfil.publico} />
      </section>

      <p className="aviso">
        {t("Esta página é material publicitário e não constitui oferta de franquia. As condições completas constam da Circular de Oferta de Franquia, entregue com no mínimo 10 dias de antecedência da assinatura de qualquer contrato ou pagamento, nos termos da Lei 13.966/2019.")}
      </p>
    </Page>
  );
}
