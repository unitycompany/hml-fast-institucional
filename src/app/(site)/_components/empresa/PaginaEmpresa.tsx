"use client";

import type { MouseEvent, ReactNode } from "react";
import styled from "@emotion/styled";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/Button";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import CarrosselMobile from "@/components/ui/CarrosselMobile";
import PublicImage from "@/components/ui/PublicImage";
import { BandeiraParaguai } from "@/components/layout/Bandeiras";
import { openWithUtm } from "@/components/utm/UtmPersist";
import { ehExterno } from "@/components/layout/_data/menuPrincipal";
import type { Dicionario } from "@/i18n/es";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import type { Acao, ConteudoEmpresa, Icone as TipoIcone, Imagem, Logo, Secao } from "./tipos";

/* Página completa de uma empresa do Grupo Fast. Mesma linguagem visual da página Steel Conecta
   (topo com garantias, números, cards, faixa grafite, chamada final vermelha e perguntas frequentes). */

const LOGO_FAST = { src: "/logo-fast-sistemas-construtivos-2026.webp", largura: 920, altura: 240 };

const Pagina = styled.div`
  --selo-azul: #1877f2;
  color: var(--color-dark);

  & h1, & h2, & h3 {
    font-family: var(--font-display);
    font-weight: 600;
    line-height: 1.1;
    margin: 0;
  }

  & p { margin: 0; }

  & .em__largura { width: 100%; max-width: 1240px; margin-inline: auto; }
  & .em__secao { padding-top: var(--fast-section-space); }

  & .em__rotulo {
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--color-muted);
    margin-bottom: 12px;
  }

  & .em__titulo { font-size: clamp(28px, 3.4vw, 44px); letter-spacing: -0.03em; max-width: 760px; }

  & .em__intro {
    margin-top: 16px;
    max-width: 680px;
    font-family: var(--font-body);
    font-size: 17px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  & .em__texto-muted {
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.55;
    color: var(--color-muted);
  }

  /* ── Topo ── */
  & .em__hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(24px, 5vw, 72px);
    padding-top: var(--fast-top);

    @media (max-width: 860px) { grid-template-columns: 1fr; }
  }

  & .em__hero h1 { font-size: clamp(36px, 4.8vw, 64px); letter-spacing: -0.045em; }
  & .em__hero-texto { display: grid; justify-items: start; gap: 18px; }

  & .em__marca { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }

  & .em__marca-logo { display: block; width: auto; height: 64px; max-width: 260px; object-fit: contain; }

  @media (max-width: 768px) {
    & .em__marca .em__marca-logo { height: 48px; }
  }

  & .em__marca-grupo {
    white-space: nowrap;
    padding-left: 14px;
    border-left: 1px solid var(--color-border);
    font-family: var(--font-body);
    font-size: 13px;
    line-height: 1.3;
    color: var(--color-muted);
  }

  & .em__hero-lead { font-family: var(--font-body); font-size: 18px; line-height: 1.6; color: var(--color-muted); }

  & .em__garantias {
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

      & svg { flex-shrink: 0; width: 22px; height: 22px; color: var(--selo-azul); }
    }
  }

  & .em__acoes { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }

  & .em__hero-imagem {
    position: relative;
    aspect-ratio: 4 / 4.2;
    overflow: hidden;
    background: var(--color-gray-surface, #f0f0f0);

    & > img { object-fit: cover; }

    @media (max-width: 860px) { aspect-ratio: 4 / 3; }
  }

  & .em__selo {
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

    & svg { width: 32px; height: 32px; color: var(--selo-azul); }
    & strong { display: block; font-family: var(--font-display); font-size: 16px; }
  }

  /* Topo com foto de produto recortada (imagem.ajuste "contain"): faixa cinza de ponta a ponta,
     com o produto solto sobre ela, sem caixa. */
  & .em__hero--faixa {
    /* segundo botão (contorno) em vermelho escuro, sem preto */
    --btn-secundario: #7D1715;
    padding-block: calc(var(--fast-top) + 16px) clamp(32px, 3vw, 48px);
    background: #f0f0f0;
    box-shadow: 0 0 0 100vmax #f0f0f0;
    clip-path: inset(0 -100vmax);

    & .em__hero-imagem.em__hero-imagem {
      aspect-ratio: 1 / 1;
      overflow: visible;
      border-radius: 0;
      background: none;

      & > img { object-fit: contain; border-radius: 0; }

      /* no celular o selo fica abaixo do produto, sem cobrir */
      @media (max-width: 860px) {
        aspect-ratio: auto;
        height: calc(62vw + 80px);

        & > img { padding-bottom: 80px; }
      }
    }
  }

  /* ── Números ── (mesmo padrão dos números da Home, AboutSection) */
  & .em__numeros {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px 24px;
    margin: clamp(48px, 6vw, 80px) auto 0;
    padding: 0;
    list-style: none;

    & li {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
      padding-left: 20px;
      border-left: 1px solid var(--color-border);
    }

    @media (max-width: 1023px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }

    /* celular: quadradinhos 2 × 2, com linha entre as colunas e entre as linhas */
    @media (max-width: 768px) {
      gap: 0;

      & li {
        gap: 2px;
        padding: 10px 12px;
        border-left: 0;

        &:nth-of-type(odd) { border-right: 1px solid var(--color-border); }
        &:nth-of-type(-n + 2) { border-bottom: 1px solid var(--color-border); }
      }
    }
  }

  & .em__numero-valor {
    font-family: var(--font-display);
    font-size: clamp(36px, 4vw, 52px);
    font-weight: 600;
    line-height: 1;
    letter-spacing: -1.5px;
  }

  & .em__numero-rotulo { font-family: var(--font-body); font-size: 14px; line-height: 1.45; color: var(--color-muted); }

  @media (max-width: 768px) {
    & .em__numero-valor { font-size: 28px; font-weight: 400; letter-spacing: -1.2px; }
    & .em__numero-rotulo { font-family: var(--font-display); font-size: 13px; line-height: 1.2; letter-spacing: -0.5px; }
  }

  & .em__fonte { margin-top: 16px; font-family: var(--font-body); font-size: 13px; color: var(--color-muted); }

  /* ── Cards ── */
  & .em__cards {
    display: grid;
    grid-template-columns: repeat(var(--colunas, 3), minmax(0, 1fr));
    gap: 20px;
    margin-top: 36px;

    @media (max-width: 960px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    @media (max-width: 600px) { grid-template-columns: 1fr; }
  }

  & .em__card {
    display: flex;
    flex-direction: column;
    border: 1px solid var(--color-border);
    background: var(--color-bg, #fff);
  }

  & .em__card-imagem {
    position: relative;
    aspect-ratio: 4 / 3;
    background: var(--color-gray-surface, #f0f0f0);

    & > img { object-fit: cover; }
    &[data-ajuste="contain"] > img { object-fit: contain; padding: 24px; }
  }

  & .em__card-texto {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
    padding: 24px;

    & h3 { font-size: 22px; }
  }

  & .em__dados {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 4px 0 0;
    padding: 0;
    list-style: none;

    & li {
      padding: 4px 10px;
      background: var(--color-gray-surface, #f2f3f5);
      font-family: var(--font-body);
      font-size: 13px;
    }
  }

  /* Botão no pé do card: sempre alinhado embaixo, mesmo com textos de tamanhos diferentes */
  & .em__card-acao {
    margin-top: auto;
    padding-top: 12px;
  }

  & .em__links {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 24px;
  }

  & .em__rodape-secao { margin-top: 28px; }

  /* ── Ícones ── */
  & .em__icones {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 16px;
    margin-top: 36px;
  }

  & .em__icone {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 24px;
    border: 1px solid var(--color-border);

    & > svg { width: 30px; height: 30px; }
    & h3 { font-size: 19px; }

    /* bandeira no lugar do ícone (Loja Fast Paraguai) */
    & .em__bandeira {
      display: inline-flex;
      & .bandeira { width: 42px; height: 30px; border: 1px solid var(--color-border); }
    }
  }

  /* ── Logo oficial no lugar do ícone ── */
  & .em__logo {
    display: flex;
    align-items: center;
    height: 56px;
    margin-bottom: 6px;

    & img { display: block; width: auto; height: 100%; max-width: 200px; object-fit: contain; object-position: left center; }
  }

  /* Na faixa grafite o logo aparece sozinho, sem fundo, em branco para ter contraste */
  & .em__logo--escuro img {
    filter: brightness(0) invert(1);
  }

  & .em__sr {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  /* ── Faixa grafite ── */
  & .em__faixa {
    margin-top: var(--fast-section-space);
    padding: clamp(56px, 7vw, 96px) 0;
    background: var(--btn-grafite, #2e3338);
    color: #ffffff;
    box-shadow: 0 0 0 100vmax var(--btn-grafite, #2e3338);
    clip-path: inset(0 -100vmax);

    & .em__titulo, & h3 { color: #ffffff; }
    & .em__intro { color: rgba(255, 255, 255, 0.78); }
    & .em__rotulo { color: rgba(255, 255, 255, 0.6); }
  }

  & .em__etapas {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
    gap: 16px;
    margin: 40px 0 0;
    padding: 0;

    & li {
      display: grid;
      align-content: start;
      gap: 10px;
      padding: 24px;
      border: 1px solid rgba(255, 255, 255, 0.18);
    }

    & svg { width: 30px; height: 30px; }
    & h3 { font-size: 20px; }

    & p {
      font-family: var(--font-body);
      font-size: 15px;
      line-height: 1.55;
      color: rgba(255, 255, 255, 0.78);
    }
  }

  & .em__etapa-numero {
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    color: rgba(255, 255, 255, 0.6);
  }

  /* Etapas no padrão claro (secao.clara): faixa cinza de ponta a ponta, cards brancos com canto
     chanfrado e ícone vermelho. */
  & .em__faixa--clara {
    background: #f0f0f0;
    color: var(--color-dark);
    box-shadow: 0 0 0 100vmax #f0f0f0;

    & .em__titulo, & h3 { color: var(--color-dark); }
    & .em__intro, & .em__etapas p { color: var(--color-muted); }

    & .em__etapas li {
      padding: 28px 24px;
      border: 0;
      background: #ffffff;
      clip-path: polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%);
    }

    & .em__etapas svg { width: 36px; height: 36px; color: var(--color-accent); }
    & .em__etapa-numero { font-size: 14px; color: var(--color-muted); }

    /* card com foto: a foto vai de borda a borda e o ícone fica numa etiqueta branca chanfrada */
    & .em__etapas li[data-foto="true"] { padding-top: 0; }

    & .em__etapa-foto {
      position: relative;
      margin: 0 -24px 6px;
      aspect-ratio: 3 / 2;
      overflow: hidden;
      background: #e2e2e2;

      & > div { position: absolute; inset: 0; }
      & img { object-fit: cover; }
    }

    & .em__etapa-icone {
      position: absolute;
      left: 0;
      bottom: 0;
      display: grid;
      place-items: center;
      padding: 12px 18px 8px 24px;
      background: #ffffff;
      clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);

      /* no celular vai para o alto: embaixo a seta do carrossel cobriria o ícone */
      @media (max-width: 768px) {
        top: 0;
        bottom: auto;
        padding: 10px 18px 10px 20px;
        clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%);
      }
    }
  }

  /* ── Destaque (texto + imagem) ── */
  & .em__destaque {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(24px, 5vw, 72px);

    &[data-invertido="true"] > .em__destaque-imagem { order: -1; }

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
      &[data-invertido="true"] > .em__destaque-imagem { order: 0; }
    }
  }

  & .em__destaque-texto { display: grid; justify-items: start; gap: 4px; }
  & .em__destaque-texto .em__acoes { margin-top: 24px; }

  & .em__destaque-imagem {
    position: relative;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: var(--color-gray-surface, #f0f0f0);

    & > img { object-fit: cover; }
  }

  & .em__checklist {
    display: grid;
    width: 100%;
    margin: 24px 0 0;
    padding: 0;
    list-style: none;

    & li {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 12px 14px 0;
      border-bottom: 1px solid var(--color-border);
      font-family: var(--font-body);
      font-size: 16px;

      & svg { flex-shrink: 0; width: 22px; height: 22px; color: var(--selo-azul); }
    }
  }

  /* ── Chamada final: faixa vermelha do site (.fast-cta--loja no globals.css) ── */
  & .em__cta.em__cta { margin: var(--fast-section-space) 0 0 !important; }

  /* ── Assinatura ── */
  & .em__assinatura {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 32px;
    margin-top: clamp(40px, 5vw, 64px);
    padding-top: 28px;
    border-top: 1px solid var(--color-border);

    & .em__marca-logo { height: 52px; }
  }

  & .em__assinatura-grupo {
    display: flex;
    align-items: center;
    gap: 16px;

    & p { font-family: var(--font-body); font-size: 15px; color: var(--color-muted); }
  }

  & .em__assinatura-logo { display: block; width: auto; height: 36px; }
`;

type Ctx = { t: (pt: string) => string; rota: (href: string) => string; area: string };

/* Clique rastreado: interno → rota do idioma + trackCta; externo → openWithUtm (nova aba). */
function aoClicar(ctx: Ctx, href: string, id: string, local: string, label: string) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (!ehExterno(href)) {
      trackCta(id, ctx.rota(href), local, label);
      return;
    }
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    openWithUtm(href, "_blank", "noopener,noreferrer", { id, local, label });
  };
}

function propsLink(ctx: Ctx, href: string, id: string, local: string, label: string) {
  const externo = ehExterno(href);
  return {
    href: externo ? href : ctx.rota(href),
    "data-cta": id,
    onClick: aoClicar(ctx, href, id, local, label),
    ...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {}),
  };
}

function Botao({ ctx, acao, local, variante, classe }: { ctx: Ctx; acao: Acao; local: string; variante?: "solid" | "outline"; classe?: string }) {
  const label = ctx.t(acao.label);
  return (
    <ButtonLink
      variant={acao.href.startsWith("/contato") ? "contact" : acao.variante ?? variante ?? "solid"}
      className={classe}
      {...propsLink(ctx, acao.href, acao.id, local, label)}
    >
      {label}
    </ButtonLink>
  );
}

/* Link de card/lista: botão secundário padrão do site (contorno grafite, sem seta). */
function BotaoLink({ ctx, href, label, id, local }: { ctx: Ctx; href: string; label: string; id: string; local: string }) {
  const texto = ctx.t(label);
  return (
    <ButtonLink variant="outline" {...propsLink(ctx, href, id, local, texto)}>
      {texto}
    </ButtonLink>
  );
}

function Foto({ ctx, imagem, classe, sizes }: { ctx: Ctx; imagem: Imagem; classe: string; sizes: string }) {
  return (
    <div className={classe} data-ajuste={imagem.ajuste ?? "cover"}>
      <PublicImage src={imagem.src} alt={ctx.t(imagem.alt)} fill sizes={sizes} />
    </div>
  );
}

/* Logo oficial (com o nome como texto alternativo) ou, sem logo, o ícone + nome. */
function MarcaItem({ ctx, logo, icon: Icone, titulo, escuro }: { ctx: Ctx; logo?: Logo; icon: TipoIcone; titulo: string; escuro?: boolean }) {
  if (!logo) {
    return (
      <>
        <Icone aria-hidden="true" />
        <h3>{ctx.t(titulo)}</h3>
      </>
    );
  }
  return (
    <>
      <div className={`em__logo${escuro ? " em__logo--escuro" : ""}`}>
        <PublicImage src={logo.src} alt={ctx.t(titulo)} width={logo.largura} height={logo.altura} sizes="200px" />
      </div>
      <h3 className="em__sr">{ctx.t(titulo)}</h3>
    </>
  );
}

const slug = (texto: string) =>
  texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

function Cabecalho({ ctx, rotulo, titulo, intro, idTitulo }: { ctx: Ctx; rotulo: string; titulo: string; intro?: string; idTitulo: string }) {
  return (
    <>
      <p className="em__rotulo">{ctx.t(rotulo)}</p>
      <h2 className="em__titulo fast-section-title" id={idTitulo}>{ctx.t(titulo)}</h2>
      {intro && <p className="em__intro fast-lead">{ctx.t(intro)}</p>}
    </>
  );
}

function SecaoEmpresa({ ctx, secao, indice }: { ctx: Ctx; secao: Secao; indice: number }) {
  const { t } = ctx;
  const idTitulo = `${ctx.area}-secao-${indice}`;
  const local = `${ctx.area}_${slug(secao.rotulo)}`;
  let corpo: ReactNode;

  switch (secao.tipo) {
    case "cards":
      corpo = (
        <section className="em__largura em__secao" id={secao.id} aria-labelledby={idTitulo}>
          <Cabecalho ctx={ctx} rotulo={secao.rotulo} titulo={secao.titulo} intro={secao.intro} idTitulo={idTitulo} />
          <CarrosselMobile className="em__cards" style={{ ["--colunas" as string]: secao.colunas ?? 3 }}>
            {secao.itens.map((item) => (
              <article className="em__card fast-card" key={item.titulo}>
                {item.imagem && (
                  <Foto ctx={ctx} imagem={item.imagem} classe="em__card-imagem fast-card-cover" sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" />
                )}
                <div className="em__card-texto">
                  <h3>{t(item.titulo)}</h3>
                  {item.dados && (
                    <ul className="em__dados" aria-label={t("Características")}>
                      {item.dados.map((d) => <li key={d}>{t(d)}</li>)}
                    </ul>
                  )}
                  <p className="em__texto-muted">{t(item.texto)}</p>
                  {item.href && (
                    <div className="em__card-acao">
                      <BotaoLink ctx={ctx} href={item.href} label={item.linkLabel ?? "Saiba mais"} id={`${local}_${slug(item.titulo)}`} local={local} />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </CarrosselMobile>
          {secao.links && (
            <div className="em__links">
              {secao.links.map((l) => (
                <BotaoLink key={l.href} ctx={ctx} href={l.href} label={l.label} id={`${local}_${slug(l.label)}`} local={local} />
              ))}
            </div>
          )}
          {secao.rodape && (
            <div className="em__rodape-secao">
              <Botao ctx={ctx} acao={secao.rodape} local={local} variante="outline" />
            </div>
          )}
        </section>
      );
      break;

    case "icones":
      corpo = (
        <section className="em__largura em__secao" id={secao.id} aria-labelledby={idTitulo}>
          <Cabecalho ctx={ctx} rotulo={secao.rotulo} titulo={secao.titulo} intro={secao.intro} idTitulo={idTitulo} />
          <CarrosselMobile className="em__icones">
            {secao.itens.map(({ icon, logo, bandeira, cor, titulo, texto, href, linkLabel }) => (
              <article className="em__icone fast-card" key={titulo} style={cor ? { ["--cor-icone" as string]: cor } : undefined}>
                {bandeira === "paraguai" ? (
                  <>
                    <span className="em__bandeira"><BandeiraParaguai /></span>
                    <h3>{t(titulo)}</h3>
                  </>
                ) : (
                  <MarcaItem ctx={ctx} logo={logo} icon={icon} titulo={titulo} />
                )}
                <p className="em__texto-muted">{t(texto)}</p>
                {href && (
                  <div className="em__card-acao">
                    <BotaoLink ctx={ctx} href={href} label={linkLabel ?? "Saiba mais"} id={`${local}_${slug(titulo)}`} local={local} />
                  </div>
                )}
              </article>
            ))}
          </CarrosselMobile>
        </section>
      );
      break;

    case "etapas":
      corpo = (
        <section className={`em__faixa${secao.clara ? " em__faixa--clara" : ""}`} id={secao.id} aria-labelledby={idTitulo}>
          <div className="em__largura">
            <Cabecalho ctx={ctx} rotulo={secao.rotulo} titulo={secao.titulo} intro={secao.intro} idTitulo={idTitulo} />
            <CarrosselMobile as="ol" className="em__etapas">
              {secao.itens.map(({ icon: Icone, logo, titulo, texto, imagem }, i) => (
                <li key={titulo} data-foto={imagem ? "true" : undefined}>
                  {imagem && (
                    <div className="em__etapa-foto">
                      <Foto ctx={ctx} imagem={imagem} classe="em__etapa-imagem" sizes="(max-width: 768px) 100vw, 300px" />
                      <span className="em__etapa-icone"><Icone aria-hidden="true" /></span>
                    </div>
                  )}
                  {!secao.semNumeros && <span className="em__etapa-numero">{String(i + 1).padStart(2, "0")}</span>}
                  {imagem ? <h3>{t(titulo)}</h3> : <MarcaItem ctx={ctx} logo={logo} icon={Icone} titulo={titulo} escuro={!secao.clara} />}
                  <p>{t(texto)}</p>
                </li>
              ))}
            </CarrosselMobile>
          </div>
        </section>
      );
      break;

    case "destaque":
      corpo = (
        <section className="em__largura em__secao em__destaque" id={secao.id} data-invertido={secao.invertido ? "true" : "false"} aria-labelledby={idTitulo}>
          <div className="em__destaque-texto">
            <Cabecalho ctx={ctx} rotulo={secao.rotulo} titulo={secao.titulo} intro={secao.texto} idTitulo={idTitulo} />
            {secao.lista && (
              <ul className="em__checklist">
                {secao.lista.map((item) => (
                  <li key={item}><SealCheckIcon weight="fill" aria-hidden="true" />{t(item)}</li>
                ))}
              </ul>
            )}
            {secao.acao && (
              <div className="em__acoes">
                <Botao ctx={ctx} acao={secao.acao} local={local} variante="outline" />
              </div>
            )}
          </div>
          <Foto ctx={ctx} imagem={secao.imagem} classe="em__destaque-imagem fast-media" sizes="(max-width: 860px) 100vw, 50vw" />
        </section>
      );
      break;
  }

  return corpo;
}

export default function PaginaEmpresa({ conteudo: c, dicionario }: { conteudo: ConteudoEmpresa; dicionario: Dicionario }) {
  const { t, rota } = useIdioma(dicionario);
  const ctx: Ctx = { t, rota, area: c.area };
  const logo = (classe: string) => (
    <PublicImage src={c.logo.src} alt={c.marca} width={c.logo.largura} height={c.logo.altura} sizes="260px" className={classe} />
  );

  return (
    <Pagina>
      <section className={`em__largura em__hero${c.imagem.ajuste === "contain" ? " em__hero--faixa" : ""}`} aria-labelledby={`${c.area}-titulo`}>
        <div className="em__hero-texto">
          <div className="em__marca">
            {logo("em__marca-logo")}
            <span className="em__marca-grupo">{t("Uma empresa do Grupo Fast")}</span>
          </div>
          <p className="em__rotulo">{t(c.rotulo)}</p>
          <h1 id={`${c.area}-titulo`}>{t(c.titulo)}</h1>
          <p className="em__hero-lead fast-lead">{t(c.lead)}</p>
          <ul className="em__garantias">
            {c.garantias.map((g) => (
              <li key={g}><SealCheckIcon weight="fill" aria-hidden="true" />{t(g)}</li>
            ))}
          </ul>
          <div className="em__acoes">
            {c.acoes.map((a, i) => (
              <Botao key={a.id} ctx={ctx} acao={a} local={`${c.area}_hero`} variante={i === 0 ? "solid" : "outline"} />
            ))}
          </div>
        </div>
        <div className="em__hero-imagem fast-media">
          <PublicImage src={c.imagem.src} alt={t(c.imagem.alt)} fill sizes="(max-width: 860px) 100vw, 50vw" />
          {c.selo && (
            <p className="em__selo">
              <SealCheckIcon weight="fill" aria-hidden="true" />
              <span>
                <strong>{t(c.selo.titulo)}</strong>
                {t(c.selo.texto)}
              </span>
            </p>
          )}
        </div>
      </section>

      <div className="em__largura">
        <ul className="em__numeros" aria-label={t("Em números")}>
          {c.numeros.map((n) => (
            <li key={n.rotulo}>
              <span className="em__numero-valor">{t(n.valor)}</span>
              <span className="em__numero-rotulo">{t(n.rotulo)}</span>
            </li>
          ))}
        </ul>
        {c.numerosFonte && <p className="em__fonte">{t(c.numerosFonte)}</p>}
      </div>

      {c.secoes.map((secao, i) => <SecaoEmpresa key={secao.titulo} ctx={ctx} secao={secao} indice={i} />)}

      <section className="em__cta fast-cta-fullwidth fast-cta--loja" aria-labelledby={`${c.area}-cta`}>
        <div className="fast-cta-copy">
          <h2 className="fast-cta-title" id={`${c.area}-cta`}>{t(c.cta.titulo)}</h2>
          <p className="fast-cta-description">{t(c.cta.texto)}</p>
        </div>
        <div className="fast-cta-actions">
          {c.cta.acoes.map((a) => (
            <Botao
              key={a.id}
              ctx={ctx}
              acao={a}
              local={`${c.area}_cta`}
              classe={`fast-cta-action${a.href.startsWith("/contato") ? "" : " btn-loja-claro"}`}
            />
          ))}
        </div>
      </section>

      {c.assinatura && (
        <div className="em__largura em__assinatura">
          {logo("em__marca-logo")}
          <div className="em__assinatura-grupo">
            <p>{t("Uma empresa do Grupo Fast")}</p>
            <PublicImage src={LOGO_FAST.src} alt="Fast Sistemas Construtivos" width={LOGO_FAST.largura} height={LOGO_FAST.altura} sizes="200px" className="em__assinatura-logo" />
          </div>
        </div>
      )}

      <PerguntasFrequentes rota={c.faq} />
    </Pagina>
  );
}
