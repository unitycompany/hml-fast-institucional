"use client";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr";
import PublicImage from "@/components/ui/PublicImage";
import { brandAsset } from "@/utils/publicAssets";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { motion } from "framer-motion";
import { useMicroHover, useSectionMotion } from "@/utils/motion";
import { useConteudo } from "@/components/ConteudoCms";

/* ── Data ──────────────────────────────────────────────── */

interface PartnerItem {
  file: string;
  name: string;
  desc: string;
}

// Marcas: lista "Marcas parceiras" do CMS FAST (padrão em src/content/editavel.ts)

/* ── Styles ─────────────────────────────────────────────── */

const Container = styled(motion.section)`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  gap: 48px;
  padding: 48px 0;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    padding: 0;
    padding-bottom: 48px;
    gap: 32px;
  }

  /* ── Left column: texts ── */

  & .texts {
    width: 50%;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 18px;
    flex: 1;
    flex-direction: column;
    /* texto longo do CMS não alarga a coluna nem empurra a grade de marcas */
    min-width: 0;

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 16px;
      width: 100%;
    }

    /* coluna alinhada à esquerda: título e texto do CMS não passam da largura dela */
    &__title,
    &__description {
      max-width: 100%;
    }

    &__title {
      font-size: 38px;
      line-height: 100%;
      font-weight: 500;
      letter-spacing: -1px;
      color: var(--color-dark);
      font-family: var(--font-display);

      @media (max-width: 768px) {
        font-size: 28px;
      }
    }

    &__description {
      font-size: 18px;
      line-height: 120%;
      font-weight: 400;
      letter-spacing: -0.5px;
      color: var(--color-muted);
      font-family: var(--font-display);

      @media (max-width: 768px) {
        font-size: 16px;
      }
    }

    &__list {
      list-style: none;
      display: flex;
      flex-direction: row;
      gap: 8px;
      width: 100%;
      flex-wrap: wrap;
      padding: 12px 0;

      @media (max-width: 768px) {
        gap: 6px;
      }

      &-item {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
        color: var(--color-muted);
        font-family: var(--font-display);
        padding: 8px 12px;
        border-radius: 99px;
        width: max-content;
        /* segmento do CMS mais longo: quebra em linhas dentro da coluna */
        max-width: 100%;
        min-width: 0;
        overflow-wrap: anywhere;
        border: 1px solid var(--color-border);

        @media (max-width: 768px) {
          font-size: 14px;
          padding: 6px 10px;
        }

        /* Selo de verificado azul (estilo Meta) */
        & > svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
          color: #1877F2;

          @media (max-width: 768px) {
            width: 16px;
            height: 16px;
          }
        }
      }
    }

    &__button {
      --btn-color: var(--color-dark);
      --btn-on: var(--color-bg);
    }
  }

  /* ── Right column: brand grid ── */

  & .companies {
    width: 50%;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row;
    flex-wrap: wrap;

    @media (max-width: 768px) {
      width: 100%;
    }

    &__list {
      list-style: none;
      width: 100%;
      display: flex;
      align-items: stretch;
      justify-content: space-between;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 8px;

      /* ── Card ── */
      &-item {
        flex: 1 1 30%;
        min-height: 132px;
        cursor: default;
        position: relative;
        border: 1px solid var(--color-border);
        border-radius: 4px;
        background: var(--color-bg);
        overflow: hidden;

        @media (max-width: 768px) {
          min-height: 62px;
          border-radius: 2px;
        }
      }

      /* ── Logo ── */
      &-logo {
        position: absolute;
        inset: 0;
        padding: 18px;
        display: flex;
        align-items: center;
        justify-content: center;

        @media (max-width: 768px) {
          padding: 12px;
        }

        & > img {
          width: 100%;
          height: 96px;
          object-fit: contain;

          @media (max-width: 768px) {
            height: 38px;
          }
        }
      }

      /* ── Overlay with description ── */
      &-overlay {
        position: absolute;
        inset: 0;
        background: var(--color-bg);
        display: flex;
        flex-direction: column;
        align-items: center;
        /* descrição do CMS maior que o cartão: rola dentro dele em vez de ser cortada */
        justify-content: safe center;
        overflow-y: auto;
        padding: 14px 12px;
        gap: 10px;
        text-align: center;
        opacity: 0;
        transition: opacity 0.25s ease;
        pointer-events: none;

        @media (max-width: 768px) {
          display: none;
        }

        @media (hover: hover) and (pointer: fine) {
          pointer-events: auto;

          &:hover {
            opacity: 1;
          }
        }
      }

      &-overlay-logo {
        width: 100%;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;

        & > img {
          width: 100%;
          height: 40px;
          object-fit: contain;

          @media (max-width: 768px) {
            height: 22px;
          }
        }
      }

      &-overlay-desc {
        max-width: 100%;
        font-family: var(--font-body);
        font-size: 11.5px;
        font-weight: 300;
        line-height: 1.2;
        color: var(--color-muted);
        letter-spacing: -0.1px;

        @media (max-width: 768px) {
          font-size: 9.5px;
          line-height: 1.3;
        }
      }
    }
  }
`;

/* ── Component ──────────────────────────────────────────── */

export default function PartnershipsSection() {
  const { t } = useIdioma();
  const sectionMotion = useSectionMotion();
  const microHover = useMicroHover();
  const conteudo = useConteudo();
  const c = conteudo.parceiros;
  const partners: PartnerItem[] = conteudo.marcas.map((m) => ({ file: m.logo, name: m.nome, desc: m.descricao }));

  /** Resolve logo path: full paths (/brands/...) are used directly, short filenames go through brandAsset() */
  const resolveLogoSrc = (file: string) =>
    file.startsWith("/") || file.startsWith("http") ? file : brandAsset(file);

  return (
    <Container aria-label={t("Nossas parcerias")} {...sectionMotion}>
      <article className="texts">
        <Text as="h2" className="texts__title" id="partnerships-title">
          {t(c.titulo)}
        </Text>
        <Text as="p" className="texts__description">
          {t(c.texto)}
        </Text>
        <ul className="texts__list" aria-label={t("Nossos segmentos")}>
          <li className="texts__list-item">
            <SealCheckIcon aria-hidden="true" weight="fill" />
            {t(c.segmento1)}
          </li>
          <li className="texts__list-item">
            <SealCheckIcon aria-hidden="true" weight="fill" />
            {t(c.segmento2)}
          </li>
          <li className="texts__list-item">
            <SealCheckIcon aria-hidden="true" weight="fill" />
            {t(c.segmento3)}
          </li>
          <li className="texts__list-item">
            <SealCheckIcon aria-hidden="true" weight="fill" />
            {t(c.segmento4)}
          </li>
        </ul>
        <motion.div {...microHover} style={{ display: "inline-flex" }}>
          <Button
            className="texts__button btn-contato"
            type="button"
            id="contact-us-button"
            variant="solid"
            aria-label={t("Entrar em contato com a Fast Sistemas Construtivos")}
            onClick={() => {
              openContactConversionPopup({ buttonId: "home_parcerias_contato", page: "/", section: "parcerias", label: "Entrar em contato" });
            }}
          >
            {t("Entrar em contato")}
          </Button>
        </motion.div>
      </article>

      <aside className="companies" aria-labelledby="partnerships-title">
        <ul className="companies__list" aria-label={t("Lista de empresas parceiras")}>
          {partners.map((p) => (
            <li key={p.name} className="companies__list-item">
              <div className="companies__list-logo">
                <PublicImage src={resolveLogoSrc(p.file)} alt={`${t("Logo")} ${p.name} - ${t("Empresa parceira")}`} title={p.name} />
              </div>
              <div className="companies__list-overlay" aria-hidden="true">
                <div className="companies__list-overlay-logo">
                  <PublicImage src={resolveLogoSrc(p.file)} alt="" />
                </div>
                <span className="companies__list-overlay-desc">{t(p.desc)}</span>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </Container>
  );
}
