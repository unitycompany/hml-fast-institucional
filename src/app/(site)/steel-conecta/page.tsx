"use client";

import styled from "@emotion/styled";
import {
  BookOpenIcon,
  FactoryIcon,
  HammerIcon,
  HardHatIcon,
  HeadsetIcon,
  MagnifyingGlassIcon,
  RulerIcon,
  SealCheckIcon,
  TruckIcon,
  WrenchIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/Button";
import CarrosselMobile from "@/components/ui/CarrosselMobile";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import PublicImage from "@/components/ui/PublicImage";
import { PAGINA_FRANQUEADO } from "@/components/layout/_data/menuPrincipal";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { STEEL_CONECTA_ES } from "./es";

/* Página da Steel Conecta para quem procura mão de obra.
   Tudo o que está aqui já é publicado pela Fast: site steelconecta.com.br (formação, certificação,
   apoio do grupo), página Sobre (ciclo de obra) e números institucionais. Não acrescentar dado novo. */

const CONTATO = "/contato/#contactForm";
const LOGO = { src: "/ecosystem/logo-steelconecta-black.webp", largura: 120, altura: 70 };
const LOGO_FAST = { src: "/logo-fast-sistemas-construtivos-2026.webp", largura: 920, altura: 240 };

const NUMEROS = [
  { valor: "+24", rotulo: "módulos de formação técnica na Fast Academy" },
  { valor: "4", rotulo: "etapas de formação até a certificação" },
  { valor: "+26", rotulo: "anos de experiência do Grupo Fast em construção a seco" },
  { valor: "+45", rotulo: "unidades Fast no Brasil" },
];

const OBRAS = [
  {
    titulo: "Obras em Steel Frame",
    texto: "Casas, obras novas e ampliações com estrutura em Steel Frame, da montagem dos perfis ao fechamento.",
    imagem: { src: "/others/obra-de-steel-frame.webp", alt: "Estrutura em Steel Frame durante uma obra" },
  },
  {
    titulo: "Reformas em Drywall",
    texto: "Paredes, divisórias, forros e revestimentos em Drywall, com obra limpa e acabamento pronto para pintura.",
    imagem: { src: "/others/cenario-com-uso-de-parede-de-drywall-fast-sistemas-construtivos.webp", alt: "Ambiente com paredes de Drywall" },
  },
  {
    titulo: "Fachadas",
    texto: "Execução e renovação de fachadas com sistemas de construção a seco, incluindo platibandas e ampliações.",
    imagem: { src: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp", alt: "Fachada em Steel Frame sendo fechada com placas Glasroc X" },
  },
];

const OUTROS_SERVICOS = [
  {
    icon: MagnifyingGlassIcon,
    titulo: "Consultoria técnica",
    texto: "Vistoria, análise de projeto e memorial, identificação de patologias e relatório técnico com proposta de solução.",
  },
  {
    icon: WrenchIcon,
    titulo: "Manutenção",
    texto: "Manutenção preventiva e corretiva de estruturas em Steel Frame, com intervenção mais rápida e menos invasiva que na alvenaria.",
  },
  {
    icon: HardHatIcon,
    titulo: "Retrofit",
    texto: "Modernização de edificações existentes: layout, sistemas, fachada e desempenho, aproveitando a leveza da construção a seco.",
  },
];

const FORMACAO = [
  {
    icon: BookOpenIcon,
    titulo: "Fast Academy",
    texto: "Mais de 24 módulos teóricos, de Drywall e Steel Frame a fachadas.",
  },
  {
    icon: HammerIcon,
    titulo: "Imersão presencial",
    texto: "Treinamento prático com montagem real de estruturas e acompanhamento direto da engenharia.",
  },
  {
    icon: HardHatIcon,
    titulo: "Acompanhamento em campo",
    texto: "Mentoria nas primeiras obras, para que o padrão seja aplicado desde o primeiro contrato.",
  },
  {
    icon: SealCheckIcon,
    titulo: "Certificação",
    texto: "Homologação como Steel Conecta Profissional, com acesso à Central Técnica e reciclagem técnica anual.",
  },
];

const PADRAO_OBRA = [
  "Levantamento da obra",
  "Proposta técnica e comercial",
  "Planejamento da obra",
  "Contrato e cronograma",
  "Diário de obra e relatório de campo",
  "Checklists de vistoria",
  "Termo de entrega da obra",
  "Manual de manutenção",
];

const APOIO = [
  {
    icon: RulerIcon,
    titulo: "Engenharia do grupo",
    texto: "A engenharia da Fast Homes e da Fast Obras valida os projetos, para o orçamento sair com precisão técnica.",
  },
  {
    icon: FactoryIcon,
    titulo: "Material direto da fábrica",
    texto: "Materiais da Fast Sistemas Construtivos e perfis da Max Steel, indústria própria de aço leve do grupo.",
  },
  {
    icon: TruckIcon,
    titulo: "Logística",
    texto: "A Fast Log Express leva o material até a obra, para o cronograma não parar por falta de peça.",
  },
  {
    icon: HeadsetIcon,
    titulo: "Central Técnica",
    texto: "Suporte técnico contínuo para projeto e cálculo durante a execução.",
  },
];

const Pagina = styled.div`
  /* Selo de verificado (azul) usado nos itens de garantia e no selo da foto */
  --selo-azul: #1877f2;
  color: var(--color-dark);

  & h1,
  & h2,
  & h3 {
    font-family: var(--font-display);
    font-weight: 600;
    line-height: 1.1;
    margin: 0;
  }

  & p {
    margin: 0;
  }

  & .sc__largura {
    width: 100%;
    max-width: 1240px;
    margin-inline: auto;
  }

  & .sc__secao {
    padding-top: var(--fast-section-space);
  }

  & .sc__rotulo {
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--color-muted);
    margin-bottom: 12px;
  }

  & .sc__titulo {
    font-size: clamp(28px, 3.4vw, 44px);
    letter-spacing: -0.03em;
    max-width: 760px;
  }

  & .sc__intro {
    margin-top: 16px;
    max-width: 680px;
    font-family: var(--font-body);
    font-size: 17px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  /* ── Topo ── */
  & .sc__hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(24px, 5vw, 72px);
    padding-top: var(--fast-top);

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
    }

    /* No celular o .app-main já desconta a altura do cabeçalho */
  }

  & .sc__hero h1 {
    font-size: clamp(36px, 4.8vw, 64px);
    letter-spacing: -0.045em;
  }

  & .sc__hero-texto {
    display: grid;
    justify-items: start;
    gap: 18px;
  }

  & .sc__marca {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 14px;
  }

  & .sc__marca-logo {
    display: block;
    width: auto;
    height: 64px;
    object-fit: contain;
  }

  @media (max-width: 768px) {
    & .sc__marca .sc__marca-logo {
      height: 48px;
    }
  }

  & .sc__marca-grupo {
    white-space: nowrap;
    padding-left: 14px;
    border-left: 1px solid var(--color-border);
    font-family: var(--font-body);
    font-size: 13px;
    line-height: 1.3;
    color: var(--color-muted);
  }

  & .sc__assinatura {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 32px;
    margin-top: clamp(40px, 5vw, 64px);
    padding-top: 28px;
    border-top: 1px solid var(--color-border);

    & .sc__marca-logo {
      height: 52px;
    }
  }

  & .sc__assinatura-grupo {
    display: flex;
    align-items: center;
    gap: 16px;

    & p {
      font-family: var(--font-body);
      font-size: 15px;
      color: var(--color-muted);
    }
  }

  & .sc__assinatura-logo {
    display: block;
    width: auto;
    height: 36px;
  }

  & .sc__hero-lead {
    font-family: var(--font-body);
    font-size: 18px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  & .sc__garantias {
    display: grid;
    gap: 10px;
    margin: 4px 0 0;
    padding: 0;
    list-style: none;

    & li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-family: var(--font-body);
      font-size: 16px;
      line-height: 1.45;

      & svg {
        flex-shrink: 0;
        width: 22px;
        height: 22px;
        color: var(--selo-azul);
      }
    }
  }

  & .sc__acoes {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
  }

  & .sc__hero-imagem {
    position: relative;
    aspect-ratio: 4 / 4.2;
    overflow: hidden;
    background: var(--color-gray-surface, #f0f0f0);

    & > img {
      object-fit: cover;
    }

    @media (max-width: 860px) {
      aspect-ratio: 4 / 3;
    }
  }

  & .sc__selo {
    position: absolute;
    left: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 22px;
    background: #ffffff;
    clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);
    font-family: var(--font-body);
    font-size: 14px;
    line-height: 1.35;

    & svg {
      width: 32px;
      height: 32px;
      color: var(--selo-azul);
    }

    & strong {
      display: block;
      font-family: var(--font-display);
      font-size: 16px;
    }
  }

  /* ── Números ── */
  & .sc__numeros {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    margin-top: clamp(48px, 6vw, 80px);
    margin-bottom: 0;
    padding: 0;
    list-style: none;

    @media (max-width: 860px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      row-gap: 32px;
    }

    & li {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding-left: 20px;
      border-left: 1px solid var(--color-border);
    }
  }

  & .sc__numero-valor {
    font-family: var(--font-display);
    font-size: clamp(36px, 4vw, 52px);
    font-weight: 600;
    line-height: 1;
    letter-spacing: -1.5px;
  }

  & .sc__numero-rotulo {
    font-family: var(--font-body);
    font-size: 14px;
    line-height: 1.45;
    color: var(--color-muted);
  }

  /* ── Serviços ── */
  & .sc__obras {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
    margin-top: 36px;

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
    }
  }

  & .sc__obra {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--color-border);
    background: var(--color-bg, #fff);
  }

  & .sc__obra-imagem {
    position: relative;
    aspect-ratio: 4 / 3;
    background: var(--color-gray-surface, #f0f0f0);

    & > img {
      object-fit: cover;
    }
  }

  & .sc__obra-texto {
    display: grid;
    gap: 8px;
    padding: 24px;

    & h3 {
      font-size: 22px;
    }

    & p {
      font-family: var(--font-body);
      font-size: 15px;
      line-height: 1.55;
      color: var(--color-muted);
    }
  }

  & .sc__outros {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 20px;
    border-top: 1px solid var(--color-border);

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
    }
  }

  & .sc__outro {
    display: grid;
    grid-template-columns: 40px 1fr;
    gap: 4px 14px;
    padding: 24px 24px 24px 0;

    & svg {
      grid-row: span 2;
      width: 32px;
      height: 32px;
    }

    & h3 {
      font-size: 19px;
    }

    & p {
      font-family: var(--font-body);
      font-size: 15px;
      line-height: 1.55;
      color: var(--color-muted);
    }

    @media (min-width: 861px) {
      & + .sc__outro {
        padding-left: 24px;
        border-left: 1px solid var(--color-border);
      }
    }

    @media (max-width: 860px) {
      padding-right: 0;
      border-bottom: 1px solid var(--color-border);
    }
  }

  /* ── Formação (faixa grafite) ── */
  & .sc__faixa {
    margin-top: var(--fast-section-space);
    padding: clamp(56px, 7vw, 96px) 0;
    background: var(--btn-grafite, #2e3338);
    color: #ffffff;
    box-shadow: 0 0 0 100vmax var(--btn-grafite, #2e3338);
    clip-path: inset(0 -100vmax);

    & .sc__titulo,
    & h3 {
      color: #ffffff;
    }

    & .sc__intro {
      color: rgba(255, 255, 255, 0.78);
    }

    & .sc__rotulo {
      color: rgba(255, 255, 255, 0.6);
    }
  }

  & .sc__etapas {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    margin: 40px 0 0;
    padding: 0;

    @media (max-width: 960px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 560px) {
      grid-template-columns: 1fr;
    }

    & li {
      display: grid;
      align-content: start;
      gap: 10px;
      padding: 24px;
      border: 1px solid rgba(255, 255, 255, 0.18);
    }

    & svg {
      width: 30px;
      height: 30px;
    }

    & h3 {
      font-size: 20px;
    }

    & p {
      font-family: var(--font-body);
      font-size: 15px;
      line-height: 1.55;
      color: rgba(255, 255, 255, 0.78);
    }
  }

  & .sc__etapa-numero {
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    color: rgba(255, 255, 255, 0.6);
  }

  /* ── Padrão de obra ── */
  & .sc__padrao {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: clamp(24px, 5vw, 72px);
    align-items: start;

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
    }
  }

  & .sc__checklist {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;

    @media (max-width: 560px) {
      grid-template-columns: 1fr;
    }

    & li {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 12px 16px 0;
      border-bottom: 1px solid var(--color-border);
      font-family: var(--font-body);
      font-size: 16px;

      & svg {
        flex-shrink: 0;
        width: 22px;
        height: 22px;
        color: var(--selo-azul);
      }
    }
  }

  /* ── Apoio do grupo ── */
  & .sc__apoio {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    margin-top: 36px;

    @media (max-width: 960px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 560px) {
      grid-template-columns: 1fr;
    }
  }

  & .sc__apoio-item {
    display: grid;
    align-content: start;
    gap: 10px;
    padding: 24px;
    border: 1px solid var(--color-border);

    & svg {
      width: 30px;
      height: 30px;
    }

    & h3 {
      font-size: 19px;
    }

    & p {
      font-family: var(--font-body);
      font-size: 15px;
      line-height: 1.55;
      color: var(--color-muted);
    }
  }

  /* ── Chamada final (faixa cinza-claro de ponta a ponta) ── */
  & .sc__cta {
    margin-top: var(--fast-section-space);
    padding: clamp(48px, 6vw, 72px) 0;
    background: var(--color-gray-surface, #f2f3f5);
    box-shadow: 0 0 0 100vmax var(--color-gray-surface, #f2f3f5);
    clip-path: inset(0 -100vmax);
  }

  & .sc__cta-grade {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 24px;

    @media (max-width: 760px) {
      grid-template-columns: 1fr;
    }
  }

  & .sc__profissional {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 20px;
    margin-top: 32px;

    & p {
      font-family: var(--font-body);
      font-size: 15px;
      color: var(--color-muted);
    }
  }
`;

export default function SteelConectaPage() {
  const { t, rota } = useIdioma(STEEL_CONECTA_ES);
  const contato = rota(CONTATO);
  const franquia = rota(PAGINA_FRANQUEADO);

  const botaoContato = (id: string, local: string) => (
    <ButtonLink
      variant="contact"
      href={contato}
      data-cta={id}
      onClick={() => trackCta(id, contato, local, t("Falar sobre minha obra"))}
    >
      {t("Falar sobre minha obra")}
    </ButtonLink>
  );

  return (
    <Pagina>
      <section className="sc__largura sc__hero" aria-labelledby="sc-titulo">
        <div className="sc__hero-texto">
          <div className="sc__marca">
            <PublicImage src={LOGO.src} alt="Steel Conecta" width={LOGO.largura} height={LOGO.altura} sizes="240px" className="sc__marca-logo" />
            <span className="sc__marca-grupo">{t("Uma empresa do Grupo Fast")}</span>
          </div>
          <p className="sc__rotulo">{t("Mão de obra especializada")}</p>
          <h1 id="sc-titulo">{t("Mão de obra qualificada para sua obra")}</h1>
          <p className="sc__hero-lead fast-lead">
            {t("A Steel Conecta é a rede do Grupo Fast que conecta clientes a profissionais franqueados com formação técnica para executar obras e reformas em construção a seco. Quem executa a sua obra foi treinado, certificado e trabalha com o apoio de todo o grupo.")}
          </p>
          <ul className="sc__garantias">
            <li><SealCheckIcon weight="fill" aria-hidden="true" />{t("Profissionais formados e certificados pelo Grupo Fast")}</li>
            <li><SealCheckIcon weight="fill" aria-hidden="true" />{t("Projeto validado pela engenharia do grupo")}</li>
            <li><SealCheckIcon weight="fill" aria-hidden="true" />{t("Material direto da fábrica e logística própria")}</li>
          </ul>
          <div className="sc__acoes">
            {botaoContato("steel_conecta_hero_contato", "steel_conecta_hero")}
            <ButtonLink
              variant="outline"
              href="#servicos"
              data-cta="steel_conecta_hero_servicos"
              onClick={() => trackCta("steel_conecta_hero_servicos", "#servicos", "steel_conecta_hero", t("Ver serviços"))}
            >
              {t("Ver serviços")}
            </ButtonLink>
          </div>
        </div>
        <div className="sc__hero-imagem fast-media">
          <PublicImage
            src="/others/obra-de-steel-frame.webp"
            alt={t("Estrutura em Steel Frame durante uma obra")}
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
          />
          <p className="sc__selo">
            <SealCheckIcon weight="fill" aria-hidden="true" />
            <span>
              <strong>{t("Steel Conecta Profissional")}</strong>
              {t("Certificação do Grupo Fast")}
            </span>
          </p>
        </div>
      </section>

      <ul className="sc__largura sc__numeros" aria-label={t("A Steel Conecta em números")}>
        {NUMEROS.map((n) => (
          <li key={n.rotulo}>
            <span className="sc__numero-valor">{t(n.valor)}</span>
            <span className="sc__numero-rotulo">{t(n.rotulo)}</span>
          </li>
        ))}
      </ul>

      <section className="sc__largura sc__secao" id="servicos" aria-labelledby="sc-servicos">
        <p className="sc__rotulo">{t("Serviços")}</p>
        <h2 className="sc__titulo fast-section-title" id="sc-servicos">{t("Da obra nova à manutenção, em construção a seco")}</h2>
        <p className="sc__intro fast-lead">
          {t("A rede Steel Conecta executa obras em Steel Frame, Drywall e fachadas, de reformas e ampliações à obra completa, e também atende consultoria, manutenção e retrofit.")}
        </p>
        <CarrosselMobile className="sc__obras">
          {OBRAS.map((o) => (
            <article className="sc__obra fast-card" key={o.titulo}>
              <div className="sc__obra-imagem fast-card-cover">
                <PublicImage src={o.imagem.src} alt={t(o.imagem.alt)} fill sizes="(max-width: 860px) 100vw, 33vw" />
              </div>
              <div className="sc__obra-texto">
                <h3>{t(o.titulo)}</h3>
                <p>{t(o.texto)}</p>
              </div>
            </article>
          ))}
        </CarrosselMobile>
        <CarrosselMobile className="sc__outros">
          {OUTROS_SERVICOS.map(({ icon: Icone, titulo, texto }) => (
            <article className="sc__outro" key={titulo}>
              <Icone aria-hidden="true" />
              <h3>{t(titulo)}</h3>
              <p>{t(texto)}</p>
            </article>
          ))}
        </CarrosselMobile>
      </section>

      <section className="sc__faixa" aria-labelledby="sc-formacao">
        <div className="sc__largura">
          <p className="sc__rotulo">{t("Formação")}</p>
          <h2 className="sc__titulo fast-section-title" id="sc-formacao">{t("Profissionais formados e certificados pelo Grupo Fast")}</h2>
          <p className="sc__intro fast-lead">
            {t("Todo profissional da rede passa pela formação do Grupo Fast, do método ensinado em aula à obra acompanhada em campo. É assim que o mesmo padrão chega a cada obra.")}
          </p>
          <CarrosselMobile as="ol" className="sc__etapas">
            {FORMACAO.map(({ icon: Icone, titulo, texto }, i) => (
              <li key={titulo}>
                <span className="sc__etapa-numero">{String(i + 1).padStart(2, "0")}</span>
                <Icone aria-hidden="true" />
                <h3>{t(titulo)}</h3>
                <p>{t(texto)}</p>
              </li>
            ))}
          </CarrosselMobile>
        </div>
      </section>

      <section className="sc__largura sc__secao sc__padrao" aria-labelledby="sc-padrao">
        <div>
          <p className="sc__rotulo">{t("Padrão de obra")}</p>
          <h2 className="sc__titulo fast-section-title" id="sc-padrao">{t("Sua obra organizada do orçamento à entrega")}</h2>
          <p className="sc__intro fast-lead">
            {t("Os profissionais Steel Conecta trabalham com o mesmo método e os mesmos documentos em todas as obras. Você sabe o que vai ser feito, acompanha o andamento e recebe a obra com tudo registrado.")}
          </p>
        </div>
        <ul className="sc__checklist">
          {PADRAO_OBRA.map((item) => (
            <li key={item}>
              <SealCheckIcon weight="fill" aria-hidden="true" />
              {t(item)}
            </li>
          ))}
        </ul>
      </section>

      <section className="sc__largura sc__secao" aria-labelledby="sc-apoio">
        <p className="sc__rotulo">{t("Apoio do grupo")}</p>
        <h2 className="sc__titulo fast-section-title" id="sc-apoio">{t("Quem executa a sua obra não trabalha sozinho")}</h2>
        <p className="sc__intro fast-lead">
          {t("A Steel Conecta é uma empresa do Grupo Fast Sistemas Construtivos. Cada profissional da rede conta com a estrutura do maior ecossistema de construção a seco do Brasil.")}
        </p>
        <CarrosselMobile className="sc__apoio">
          {APOIO.map(({ icon: Icone, titulo, texto }) => (
            <article className="sc__apoio-item fast-card" key={titulo}>
              <Icone aria-hidden="true" />
              <h3>{t(titulo)}</h3>
              <p>{t(texto)}</p>
            </article>
          ))}
        </CarrosselMobile>
      </section>

      <section className="sc__cta" aria-labelledby="sc-cta">
        <div className="sc__largura sc__cta-grade">
          <div>
            <h2 className="sc__titulo fast-section-title" id="sc-cta">{t("Vai construir ou reformar?")}</h2>
            <p className="sc__intro fast-lead">
              {t("Conte sobre a sua obra. A equipe Fast entra em contato para entender o projeto e conectar você a um profissional Steel Conecta.")}
            </p>
          </div>
          {botaoContato("steel_conecta_cta_contato", "steel_conecta_cta")}
        </div>
      </section>

      <div className="sc__largura">
        <div className="sc__profissional">
          <p>{t("É profissional de obra e quer fazer parte da rede?")}</p>
          <ButtonLink
            variant="outline"
            href={franquia}
            data-cta="steel_conecta_franquia"
            onClick={() => trackCta("steel_conecta_franquia", franquia, "steel_conecta_profissional", t("Conheça a franquia Steel Conecta"))}
          >
            {t("Conheça a franquia Steel Conecta")}
          </ButtonLink>
        </div>
      </div>

      <div className="sc__largura sc__assinatura">
        <PublicImage src={LOGO.src} alt="Steel Conecta" width={LOGO.largura} height={LOGO.altura} sizes="240px" className="sc__marca-logo" />
        <div className="sc__assinatura-grupo">
          <p>{t("Uma empresa do Grupo Fast")}</p>
          <PublicImage src={LOGO_FAST.src} alt="Fast Sistemas Construtivos" width={LOGO_FAST.largura} height={LOGO_FAST.altura} sizes="200px" className="sc__assinatura-logo" />
        </div>
      </div>

      <PerguntasFrequentes rota="/steel-conecta" />
    </Pagina>
  );
}
