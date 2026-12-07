"use client";

/* Página "Seja um Franqueado" — layout baseado na LP oficial de franquias
   (franquias.fastsistemasconstrutivos.com.br), dentro do site institucional
   (menu e rodapé do site). Textos, números e links são os mesmos publicados na LP:
   não acrescentar dados sem fonte oficial. */

import styled from "@emotion/styled";
import { BriefcaseIcon, GraduationCapIcon, HardHatIcon, StorefrontIcon } from "@phosphor-icons/react/dist/ssr";
import { LINKS_GRUPO } from "@/components/layout/_data/menuPrincipal";
import PublicImage from "@/components/ui/PublicImage";
import { openWithUtm } from "@/components/utm/UtmPersist";
import { trackCta } from "@/utils/cta";
import { useIdioma } from "@/i18n/useIdioma";
import { FRANQUIA_ES } from "./es";

const MODELOS = [
  {
    id: "franquia_modelo_fast_loja",
    href: LINKS_GRUPO.franquias,
    icon: StorefrontIcon,
    titulo: "Fast Loja",
    texto: "Opere uma loja de materiais para construção a seco com a marca Fast e suporte comercial, técnico e operacional da rede.",
    acao: "Conhecer a franquia Fast Loja",
  },
  {
    id: "franquia_modelo_steel_conecta",
    href: LINKS_GRUPO.steelConecta,
    icon: HardHatIcon,
    titulo: "Steel Conecta",
    texto: "Empreenda na execução de obras em Steel Frame com formação técnica e suporte comercial e operacional.",
    acao: "Conhecer a franquia Steel Conecta",
  },
];

const PERFIS = [
  {
    id: "franquia_perfil_empresario",
    href: "/virar-franqueado-fast/empresario", // página própria no institucional
    icon: BriefcaseIcon,
    titulo: "Já sou empresário",
    acao: "Quero investir",
    texto: "Para quem possui capital ou empresa e busca diversificar com uma operação estruturada em um mercado em crescimento.",
  },
  {
    id: "franquia_perfil_do_setor",
    href: "/virar-franqueado-fast/do-setor", // página própria no institucional
    icon: GraduationCapIcon,
    titulo: "Sou do setor",
    acao: "Quero empreender",
    texto: "Para quem já conhece construção a seco, Drywall, Steel Frame, obras ou materiais e quer transformar experiência em negócio próprio.",
  },
];

const NUMEROS = [
  { valor: "+45", titulo: "unidades no Brasil", nota: "maior rede de construção a seco do país" },
  { valor: "25", titulo: "anos de expertise", nota: "no setor de construção civil" },
  { valor: "1,5 mi", titulo: "de m² de placas por mês", nota: "maior compradora de placas do Brasil" },
  { valor: "15", titulo: "meses de payback médio", nota: "com casos registrados em 6 meses" },
];

const Page = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 140px 0 72px;
  color: var(--color-dark);

  @media (max-width: 768px) {
    padding: 104px 0 48px;
  }

  /* ── Chamada ─────────────────────────────── */
  & .franquia__hero {
    width: 100%;
    max-width: 760px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    text-align: center;
  }

  & .franquia__eyebrow {
    margin: 0;
    font-family: var(--font-body);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--color-brand, #c71920);
  }

  & .franquia__title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(36px, 5.4vw, 64px);
    font-weight: 600;
    line-height: 1.08;
    letter-spacing: -1.5px;
  }

  & .franquia__lead {
    margin: 0;
    max-width: 540px;
    font-family: var(--font-body);
    font-size: 17px;
    line-height: 1.55;
    color: var(--color-muted);
  }

  /* ── Perfis ──────────────────────────────── */
  & .franquia__modelos {
    width: 100%;
    max-width: 760px;
    margin-top: 64px;
    scroll-margin-top: 96px;
  }

  & .franquia__modelos > h2 {
    margin-bottom: 12px;
    font-family: var(--font-display);
    font-size: clamp(28px, 4vw, 38px);
    line-height: 1.12;
  }

  & .franquia__modelos > .franquia__perfis { margin-top: 24px; }

  & .franquia__modelos .ui-button--outline {
    width: fit-content;
    max-width: 100%;
    white-space: normal;
    text-align: center;
  }

  & .franquia__perfis {
    width: 100%;
    max-width: 760px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin-top: 48px;

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
      margin-top: 36px;
    }
  }

  & .franquia__perfil {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 32px;
    border: 1px solid var(--color-border);
    border-radius: 16px;
    background: var(--color-bg, #fff);
    color: inherit;
    text-align: left;
    text-decoration: none;
    transition: border-color 180ms ease;

    &:hover {
      border-color: var(--color-dark);
    }

    &:focus-visible {
      outline: 2px solid var(--color-dark);
      outline-offset: 4px;
    }

    @media (max-width: 640px) {
      padding: 24px;
    }
  }

  & .franquia__perfil-topo {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
  }

  & .franquia__perfil-icone {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    color: var(--color-dark);

    & svg {
      width: 20px;
      height: 20px;
    }
  }


  & .franquia__perfil-titulo {
    margin: 0;
    font-family: var(--font-display);
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.4px;
  }

  & .franquia__perfil-texto {
    margin: 0;
    flex: 1;
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.55;
    color: var(--color-muted);
  }

  /* Ação no padrão dos botões do site: branco com contorno preto; preto no hover do card */
  & .franquia__perfil-acao {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    align-self: flex-start;
    margin-top: 10px;
    padding: 10px 20px;
    border: 1px solid #050505;
    border-radius: 999px;
    background: #ffffff;
    color: #050505;
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 500;
    transition: background-color 180ms ease, color 180ms ease;

    & svg {
      width: 16px;
      height: 16px;
    }
  }

  & .franquia__perfil:hover .franquia__perfil-acao,
  & .franquia__perfil:focus-visible .franquia__perfil-acao {
    background: #050505;
    color: #ffffff;
  }

  /* ── Foto ────────────────────────────────── */
  & .franquia__foto {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 7;
    margin-top: 88px;
    overflow: hidden;
    border-radius: 24px;
    background: var(--color-gray-surface, #f0f0f0);

    & img {
      object-fit: cover;
    }

    @media (max-width: 768px) {
      aspect-ratio: 4 / 3;
      margin-top: 56px;
      border-radius: 18px;
    }
  }

  /* ── Números ─────────────────────────────── */
  & .franquia__numeros {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px;
    margin: 64px 0 0;
    padding: 0;
    list-style: none;

    @media (max-width: 900px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      row-gap: 40px;
    }
  }

  & .franquia__numero {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-left: 22px;
    border-left: 1px solid var(--color-border);
  }

  & .franquia__numero-valor {
    font-family: var(--font-display);
    font-size: clamp(40px, 4.4vw, 56px);
    font-weight: 600;
    line-height: 1;
    letter-spacing: -1.5px;
  }

  & .franquia__numero-titulo {
    margin-top: 10px;
    font-family: var(--font-body);
    font-size: 16px;
    font-weight: 500;
  }

  & .franquia__numero-nota {
    font-family: var(--font-body);
    font-size: 13px;
    line-height: 1.45;
    color: var(--color-muted);
  }

  /* ── Aviso legal (Lei 13.966/2019) ───────── */
  & .franquia__aviso {
    width: 100%;
    max-width: 720px;
    margin: 64px 0 0;
    align-self: flex-start;
    font-family: var(--font-body);
    font-size: 12px;
    line-height: 1.6;
    color: var(--color-muted);
  }

  @media (prefers-reduced-motion: reduce) {
    & .franquia__perfil,
    & .franquia__perfil-acao {
      transition: none;
    }
  }
`;

export default function VirarFranqueadoPage() {
  const { t, rota } = useIdioma(FRANQUIA_ES);
  return (
    <Page>
      <section className="franquia__hero" aria-labelledby="franquia-titulo">
        <p className="franquia__eyebrow">{t("Franquia Fast Sistemas Construtivos")}</p>
        <h1 className="franquia__title" id="franquia-titulo">
          {t("A maior rede de construção a seco do Brasil está abrindo novas praças")}
        </h1>
        <p className="franquia__lead">
          {t("Abra uma unidade Fast em uma região disponível e entre no mercado de construção a seco com uma rede estruturada, marca consolidada e suporte comercial, técnico e operacional. Para começar, diga de onde você vem.")}
        </p>
      </section>

      <nav className="franquia__perfis" aria-label={t("Escolha o seu perfil")}>
        {PERFIS.map(({ id, href, icon: Icone, titulo, texto, acao }) => {
          const externo = href.startsWith("http");
          return (
            <a
              key={id}
              id={id}
              className="franquia__perfil"
              href={externo ? href : rota(href)}
              target={externo ? "_blank" : undefined}
              rel={externo ? "noopener noreferrer" : undefined}
              aria-label={`${t(titulo)}: ${t(acao)}${externo ? ` ${t("(abre em nova aba)")}` : ""}`}
              onClick={(e) => trackCta(id, e.currentTarget.href, "franquia_perfis", titulo)}
            >
              <span className="franquia__perfil-topo" aria-hidden="true">
                <span className="franquia__perfil-icone"><Icone /></span>
              </span>
              <span className="franquia__perfil-titulo">{t(titulo)}</span>
              <span className="franquia__perfil-texto">{t(texto)}</span>
              <span className="franquia__perfil-acao" aria-hidden="true">
                {t(acao)}
              </span>
            </a>
          );
        })}
      </nav>

      <section className="franquia__modelos" id="modelos-de-franquia" aria-labelledby="modelos-de-franquia-titulo">
        <h2 id="modelos-de-franquia-titulo">{t("Modelos de franquia do Grupo Fast")}</h2>
        <p className="franquia__lead">{t("Conheça as opções para operar uma loja de materiais ou empreender na execução de obras.")}</p>
        <div className="franquia__perfis">
          {MODELOS.map(({ id, href, icon: Icone, titulo, texto, acao }) => (
            <article className="franquia__perfil" key={id}>
              <span className="franquia__perfil-icone" aria-hidden="true"><Icone /></span>
              <h3 className="franquia__perfil-titulo">{t(titulo)}</h3>
              <p className="franquia__perfil-texto">{t(texto)}</p>
              <a
                className="ui-button--outline"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-cta={id}
                onClick={(event) => {
                  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                  event.preventDefault();
                  openWithUtm(href, "_blank", "noopener,noreferrer", { id, local: "franquia_modelos", label: acao });
                }}
              >
                {t(acao)}
              </a>
            </article>
          ))}
        </div>
      </section>

      <figure className="franquia__foto">
        <PublicImage
          src="/franchising/fachada-de-uma-franquia-da-fast-sistemas-construtivos.webp"
          alt={t("Fachada de uma loja franqueada Fast Sistemas Construtivos")}
          fill
          sizes="(max-width: 1280px) 100vw, 1200px"
        />
      </figure>

      <ul className="franquia__numeros" aria-label={t("A rede Fast em números")}>
        {NUMEROS.map((n) => (
          <li key={n.titulo} className="franquia__numero">
            <span className="franquia__numero-valor">{t(n.valor)}</span>
            <span className="franquia__numero-titulo">{t(n.titulo)}</span>
            <span className="franquia__numero-nota">{t(n.nota)}</span>
          </li>
        ))}
      </ul>

      <p className="franquia__aviso">
        {t("Esta página é material publicitário e não constitui oferta de franquia. As condições completas constam da Circular de Oferta de Franquia, entregue com no mínimo 10 dias de antecedência da assinatura de qualquer contrato ou pagamento, nos termos da Lei 13.966/2019.")}
      </p>
    </Page>
  );
}
