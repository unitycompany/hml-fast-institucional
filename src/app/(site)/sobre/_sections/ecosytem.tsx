"use client";
import PublicImage from "@/components/ui/PublicImage";
import Link from "next/link";
import styled from "@emotion/styled";
import { LINKS_GRUPO } from "@/components/layout/_data/menuPrincipal";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { SOBRE_ES } from "../es";

const EMPRESAS = [
    { id: "fast_homes", nome: "Fast Homes", logo: "/ecosystem/logo-fasthomes.webp", href: LINKS_GRUPO.fastHomes },
    { id: "max_steel", nome: "Max Steel", logo: "/ecosystem/logo-maxsteel.webp", href: LINKS_GRUPO.maxSteel },
    { id: "steel_conecta", nome: "Steel Conecta", logo: "/ecosystem/logo-steelconecta-black.webp", href: "/steel-conecta" },
    { id: "fast_obras", nome: "Fast Obras", logo: "/ecosystem/logo-fastobras.webp", href: "https://www.fastobras.com.br/" },
    { id: "unity_company", nome: "Unity Company", logo: "/ecosystem/logo-unity-company.webp", href: "https://unitycompany.com.br/unity-company/" },
    { id: "fast_sistemas", nome: "Fast Sistemas Construtivos", logo: "/logo-fast-sistemas-construtivos-2026.webp", href: "/fast-sistemas-construtivos" },
];

/* Faixa cinza de ponta a ponta (como as faixas de CTA): título em cima e os logos em cartões brancos embaixo. */
const EcosystemContainer = styled.section`
    width: 100%;
    margin: 32px 0;
    padding: 56px 0;
    position: relative;
    isolation: isolate;
    background: var(--color-gray-surface, #F0F0F0);

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        background: var(--color-gray-surface, #F0F0F0);
        box-shadow: 0 0 0 100vmax var(--color-gray-surface, #F0F0F0);
        clip-path: inset(0 -100vmax);
        pointer-events: none;
    }

    @media (max-width: 768px) {
        padding: 32px 0;
    }

    /* mesma tipografia das faixas (.fast-cta-title / .fast-cta-description) */
    & .ecosystem__title {
        margin: 0;
        font-family: var(--font-body);
        font-size: clamp(24px, 2.4vw, 34px);
        line-height: 1.3;
        font-weight: 700;
        letter-spacing: -0.6px;
        color: #191A1A;
    }

    & .ecosystem__description {
        margin: 6px 0 0;
        font-family: var(--font-display);
        font-size: 17px;
        line-height: 1.5;
        color: #4A4F54;
    }

    & .ecosystem__container {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 12px;
        margin-top: 32px;

        @media (max-width: 1000px) {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        @media (max-width: 768px) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            margin-top: 24px;
        }
    }

    & .ecosystem__container-item {
        height: 168px;
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: #FFFFFF;
        transition: transform 250ms ease;

        &:hover {
            transform: scale(1.04);
        }

        @media (prefers-reduced-motion: reduce) {
            transition: none;
            &:hover { transform: none; }
        }

        &:focus-visible {
            outline: 2px solid var(--color-dark);
            outline-offset: 2px;
        }

        & > img {
            width: 132px;
            height: 132px;
            object-fit: contain;
        }

        @media (max-width: 768px) {
            height: 104px;

            & > img {
                width: 112px;
                height: 80px;
            }
        }
    }
`

export default function EcosystemSection() {
  const { t, rota } = useIdioma(SOBRE_ES);

    return <EcosystemContainer aria-label={t("Ecossistema Fast")}>
        <h2 className="ecosystem__title">{t("Conheça as soluções do Grupo Fast")}</h2>
        <p className="ecosystem__description">{t("Da fabricação aos projetos de casas e oportunidades de franquia.")}</p>
        <div className="ecosystem__container" role="group" aria-label={t("Empresas do ecossistema Fast")}>
            {EMPRESAS.map(({ id, nome, logo, href }) => {
                const externo = href.startsWith("https://");
                const destino = rota(href);
                const ctaId = `sobre_ecossistema_${id}`;
                return (
                    <Link
                        key={id}
                        className="ecosystem__container-item"
                        href={destino}
                        target={externo ? "_blank" : undefined}
                        rel={externo ? "noopener noreferrer" : undefined}
                        aria-label={nome}
                        data-cta={ctaId}
                        onClick={() => trackCta(ctaId, destino, "sobre_ecossistema", nome)}
                    >
                        <PublicImage src={logo} alt="" />
                    </Link>
                );
            })}
        </div>
    </EcosystemContainer>
}
