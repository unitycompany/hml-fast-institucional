"use client";

import styled from "@emotion/styled";
import { ButtonLink } from "@/components/ui/Button";
import PublicImage from "@/components/ui/PublicImage";
import { openWithUtm } from "@/components/utm/UtmPersist";
import { useIdioma } from "@/i18n/useIdioma";
import { EMPRESAS, EMPRESAS_ES } from "./grupoEmpresas";

const Page = styled.div`
  max-width: 1240px;
  margin-inline: auto;
  padding: clamp(96px, 12vw, 152px) 0 64px;
  color: var(--color-dark);

  & .empresa__hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: clamp(24px, 5vw, 72px);
  }

  & .empresa__copy {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  /* Assinatura da empresa no topo: logo (quando existe no projeto) ou o nome em destaque */
  & .empresa__marca {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 14px;
    margin-bottom: 4px;
  }

  & .empresa__marca-logo {
    display: block;
    width: auto;
    height: 64px;
    max-width: 260px;
    object-fit: contain;
  }

  & .empresa__marca-nome {
    font-family: var(--font-display);
    font-size: clamp(24px, 2.4vw, 30px);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1;
    color: var(--color-dark);
  }

  @media (max-width: 768px) {
    & .empresa__marca .empresa__marca-logo {
      height: 48px;
    }
  }

  & .empresa__marca-grupo {
    white-space: nowrap;
    padding-left: 14px;
    border-left: 1px solid var(--color-border);
    font-family: var(--font-body);
    font-size: 13px;
    line-height: 1.3;
    color: var(--color-muted);
  }

  /* Plaquinha branca com a logo sobre a foto (canto chanfrado, como os botões) */
  & .empresa__selo {
    position: absolute;
    left: 0;
    bottom: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    padding: 14px 22px;
    background: #ffffff;
    clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);

    & img {
      display: block;
      width: auto;
      height: 40px;
      object-fit: contain;
    }

    & span {
      font-family: var(--font-display);
      font-size: 20px;
      font-weight: 700;
      color: var(--color-dark);
    }
  }

  /* Faixa de assinatura no fim da página */
  & .empresa__assinatura {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 32px;
    margin-top: clamp(48px, 6vw, 80px);
    padding-top: 28px;
    border-top: 1px solid var(--color-border);

    & .empresa__marca-logo {
      height: 48px;
    }

    & .empresa__grupo {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    & p {
      font-family: var(--font-body);
      font-size: 15px;
      color: var(--color-muted);
    }

    & .empresa__grupo-logo {
      display: block;
      width: auto;
      height: 36px;
    }
  }

  & h1, & h2, & h3 {
    font-family: var(--font-display);
    font-weight: 600;
    line-height: 1.1;
  }

  & h1 { font-size: clamp(32px, 4.6vw, 62px); letter-spacing: -0.045em; }
  & h2 { font-size: clamp(24px, 3vw, 36px); }
  & h3 { font-size: 23px; }

  & .empresa__descricao, & .empresa__area p {
    color: var(--color-muted);
    line-height: 1.55;
  }

  & .empresa__acoes {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
  }

  & .empresa__imagem {
    position: relative;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: var(--radius-lg);
    background: var(--color-gray-surface);
  }

  & .empresa__imagem img { object-fit: cover; }

  & .empresa__atuacao { margin-top: clamp(36px, 6vw, 72px); }

  & .empresa__areas {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
    gap: 16px;
    margin-top: 20px;
  }

  & .empresa__area {
    display: grid;
    align-content: start;
    gap: 8px;
    padding: 24px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
  }

  @media (max-width: 768px) {
    padding: 32px 0 48px;
    & .empresa__hero { grid-template-columns: 1fr; }
  }
`;

export default function GrupoEmpresa({ empresa }: { empresa: keyof typeof EMPRESAS }) {
  const { t, rota } = useIdioma(EMPRESAS_ES);
  const info = EMPRESAS[empresa];
  const { externo, interno } = info;
  const marca = (classe: string) =>
    info.logo ? (
      <PublicImage
        src={info.logo.src}
        alt={info.marca}
        width={info.logo.largura}
        height={info.logo.altura}
        className={classe}
      />
    ) : (
      <span className="empresa__marca-nome">{info.marca}</span>
    );
  const linkInterno = (
    <ButtonLink variant={!externo || interno.principal ? "solid" : "outline"} href={rota(interno.href)}>
      {t(interno.label)}
    </ButtonLink>
  );

  return (
    <Page>
      <section className="empresa__hero" aria-labelledby="empresa-titulo">
        <div className="empresa__copy">
          <div className="empresa__marca">
            {marca("empresa__marca-logo")}
            <span className="empresa__marca-grupo">{t("Uma empresa do Grupo Fast")}</span>
          </div>
          <h1 id="empresa-titulo">{t(info.titulo)}</h1>
          <p className="empresa__descricao">{t(info.descricao)}</p>
          <div className="empresa__acoes">
            {interno.principal && linkInterno}
            {externo && <ButtonLink
              variant={interno.principal ? "outline" : "solid"}
              href={externo.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cta={externo.id}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                event.preventDefault();
                openWithUtm(externo.href, "_blank", "noopener,noreferrer", {
                  id: externo.id, local: "grupo_apresentacao", label: externo.label,
                });
              }}
            >
              {t(externo.label)}
            </ButtonLink>}
            {!interno.principal && linkInterno}
          </div>
        </div>
        <div className="empresa__imagem">
          <PublicImage src={info.imagem.src} alt={t(info.imagem.alt)} fill sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="empresa__selo" aria-hidden="true">
            {info.logo
              ? <PublicImage src={info.logo.src} alt="" width={info.logo.largura} height={info.logo.altura} sizes="200px" />
              : <span>{info.marca}</span>}
          </div>
        </div>
      </section>
      <section className="empresa__atuacao" aria-labelledby="empresa-atuacao">
        <h2 id="empresa-atuacao">{t(info.subtitulo)}</h2>
        <div className="empresa__areas">
          {info.areas.map(([titulo, descricao]) => (
            <article className="empresa__area" key={titulo}>
              <h3>{t(titulo)}</h3>
              <p>{t(descricao)}</p>
            </article>
          ))}
        </div>
      </section>
      {empresa !== "fast" && (
        <div className="empresa__assinatura">
          {marca("empresa__marca-logo")}
          <div className="empresa__grupo">
            <p>{t("Uma empresa do Grupo Fast")}</p>
            <PublicImage
              src="/logo-fast-sistemas-construtivos-2026.webp"
              alt="Fast Sistemas Construtivos"
              width={920}
              height={240}
              sizes="200px"
              className="empresa__grupo-logo"
            />
          </div>
        </div>
      )}
    </Page>
  );
}
