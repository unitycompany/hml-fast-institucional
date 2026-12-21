"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { useConteudo } from "@/components/ConteudoCms";
import { motion } from "framer-motion";
import { useSectionMotion } from "@/utils/motion";

import { openLightbox } from "@/components/ui/Lightbox";

const AboutSectionContainer = styled(motion.section)`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 48px;
    padding-top: 48px;

    @media (max-width: 768px) {
        gap: 24px;
        padding-top: 48px;
    }

    & .texts {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 260px;
        flex: 1;
        flex-direction: row;
        /* textos do CMS: o bloco nunca passa da largura da seção */
        max-width: 100%;

        @media (max-width: 768px) {
            flex-direction: column;
            gap: 22px;
        }

        &__title {
            font-size: 38px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-dark);
            font-family: var(--font-display);
            flex: 1;
            min-width: 0;
            max-width: 100%;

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
            flex: 1;
            min-width: 0;
            max-width: 100%;

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }

    & > .fachada {
        display: block;
        width: 100%;
        border-radius: var(--radius-imagem, 20px);
        overflow: hidden;

        & > img {
            display: block;
            width: 100%;
            height: auto;
            cursor: zoom-in;

            /* no celular a foto fica um pouco menor (quadrada em vez de 3:4), centrada na fachada */
            @media (max-width: 768px) {
                aspect-ratio: 1 / 1;
                object-fit: cover;
                object-position: center 55%;
            }
        }
    }
`

/* Números: 4 lado a lado no computador; no celular grade 2×2 em quadrados, com linhas entre eles (sem carrossel) */
const Numeros = styled.ul`
    width: 100%;
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 48px;

    @media (max-width: 1023px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 32px;
    }

    @media (max-width: 768px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0;
    }

    & > li {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        min-width: 0;

        @media (max-width: 768px) {
            gap: 2px;
            justify-content: flex-start;
            padding: 10px 12px;

            /* linha vertical entre as colunas e horizontal entre as linhas */
            &:nth-of-type(odd) { border-right: 1px solid var(--color-border); }
            &:nth-of-type(-n + 2) { border-bottom: 1px solid var(--color-border); }
        }
    }

    /* número e texto do CMS ficam dentro do item, mesmo mais longos */
    & .number,
    & .description {
        max-width: 100%;
    }

    & .number {
        font-size: 62px;
        line-height: 100%;
        font-weight: 400;
        letter-spacing: -2px;
        font-family: var(--font-display);

        @media (max-width: 768px) {
            font-size: 28px;
            letter-spacing: -1.2px;
        }
    }

    & .description {
        font-size: 18px;
        line-height: 120%;
        font-weight: 400;
        letter-spacing: -0.5px;
        color: var(--color-muted);
        font-family: var(--font-display);

        @media (max-width: 768px) {
            font-size: 13px;
        }
    }
`

export default function AboutSection() {
    const { t } = useIdioma();
    const sectionMotion = useSectionMotion();
    const c = useConteudo().sobre;
    const fachadaAlt = t(c.foto.alt);

    return <AboutSectionContainer id="about" aria-label={t("Sobre a Fast Sistemas Construtivos")} {...sectionMotion}>
    <header className="texts">
        <Text as="h2" className="texts__title" id="about-title">
            {t(c.titulo)}
        </Text>
        <Text as="p" className="texts__description">
            {t(c.texto)}
        </Text>
    </header>
    <picture className="fachada">
        <source
            media="(max-width: 768px)"
            srcSet={c.foto_mobile.url}
            width={828}
            height={1104}
        />
        <img
            src={c.foto.url}
            width={2000}
            height={663}
            alt={fachadaAlt}
            title={t("Loja Fast Sistemas Construtivos")}
            onClick={({ currentTarget }) => openLightbox(currentTarget.currentSrc || currentTarget.src, fachadaAlt)}
        />
    </picture>
    <Numeros aria-label={t("Estatísticas da empresa")}>
        {[
            [c.numero1, c.texto1],
            [c.numero2, c.texto2],
            [c.numero3, c.texto3],
            [c.numero4, c.texto4],
        ].map(([numero, texto], i) => (
            <li key={i}>
                <Text as="p" className="number">{t(numero)}</Text>
                <Text as="p" className="description">{t(texto)}</Text>
            </li>
        ))}
    </Numeros>
  </AboutSectionContainer>
}