"use client";
import PublicImage from "@/components/ui/PublicImage";
import Link from "next/link";
import styled from "@emotion/styled";
import { motion, useReducedMotion } from "framer-motion";
import { LINKS_GRUPO } from "@/components/layout/_data/menuPrincipal";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { SOBRE_ES } from "../es";

const EcosystemLink = motion.create(Link);
const EMPRESAS = [
    { id: "fast_homes", nome: "Fast Homes", logo: "/ecosystem/logo-fasthomes.webp", href: LINKS_GRUPO.fastHomes },
    { id: "max_steel", nome: "Nova Metálica", logo: "/ecosystem/logo-novametalica.webp", href: LINKS_GRUPO.maxSteel },
    { id: "steel_conecta", nome: "Steel Conecta", logo: "/ecosystem/logo-steelconecta-black.webp", href: "/steel-conecta" },
    { id: "fast_obras", nome: "Fast Obras", logo: "/ecosystem/logo-fastobras.webp", href: "https://www.fastobras.com.br/" },
    { id: "unity_company", nome: "Unity Company", logo: "/ecosystem/logo-unity-company.webp", href: "https://unitycompany.com.br/unity-company/" },
    { id: "fast_sistemas", nome: "Fast Sistemas Construtivos", logo: "/logo-fast-sistemas-construtivos-2026.webp", href: "/fast-sistemas-construtivos" },
];

const EcosystemContainer = styled(motion.section)`
    width: 100%;
    padding: 96px 0 0px 0;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    position: relative;
    isolation: isolate;

    @keyframes cardShineSweep {
        0% {
            transform: translateX(-140%) rotate(12deg);
            opacity: 0;
        }
        15% {
            opacity: 0.25;
        }
        45% {
            transform: translateX(140%) rotate(12deg);
            opacity: 0;
        }
        100% {
            transform: translateX(140%) rotate(12deg);
            opacity: 0;
        }
    }


    @media (max-width: 768px) {
        padding: 24px 0 24px 0;
        flex-direction: column;
        align-items: center;
        gap: 32px;
    }

    & .bg {
        position: absolute;
        inset: 0;
        left: 50%;
        width: 100vw;
        background-color: var(--color-bg);
        transform: translateX(-50%);    
        z-index: -1;
    }
    
    & .ecosystem__title {
        font-size: 38px;
        line-height: 100%;
        font-weight: 500;
        letter-spacing: -1px;
        color: var(--color-dark);
        font-family: var(--font-display);
        width: 40%;
        text-align: center;

        @media (max-width: 768px) {
            font-size: 28px;
            width: 100%;
        }
    }

    & .ecosystem__container {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        left: 50%;
        top: 45%;
        transform: translate(-50%, -50%);
        gap: 8px;

        @media (max-width: 768px) {
            gap: 2px;
            position: relative;
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: repeat(2, 1fr);
            left: auto;
            top: auto;
            transform: none;
        }

        & .ecosystem__container-item {
            width: 100%;
            height: 184px;
            display: flex;
            justify-content: center;
            align-items: center;
            border: 1px solid #f1f1f1;
            background-color: var(--color-bg);
            border-radius: 6px;
            position: relative;
            will-change: transform, opacity, filter;
            overflow: hidden;

            &:focus-visible {
                outline: 2px solid var(--color-dark);
                outline-offset: 2px;
            }

            &::after {
                content: "";
                position: absolute;
                top: -30%;
                left: -60%;
                width: 60%;
                height: 160%;
                background: linear-gradient(
                    120deg,
                    rgba(255, 255, 255, 0) 0%,
                    rgba(255, 255, 255, 0.6) 45%,
                    rgba(255, 255, 255, 0) 100%
                );
                mix-blend-mode: screen;
                opacity: 0;
                pointer-events: none;
                animation: cardShineSweep 4.8s ease-in-out infinite;
            }

            @media (max-width: 768px) {
                width: 100%;
                height: 96px;
                border-radius: 2px;
            }

            & > img {
                width: 132px;
                height: 132px;
                object-fit: contain;

                @media (max-width: 768px) {
                    width: 74px;
                    height: 96px;
                }
            }

            &:nth-of-type(1) {
                top: 0;
            }

            &:nth-of-type(2) {
                top: 0px;

                @media (max-width: 768px) {
                    top: 0px;
                }
            }

            &:nth-of-type(3) {
                top: 0px;
                
                @media (max-width: 768px) {
                    top: 0px;
                }
            }

            &:nth-of-type(4) {
                top: 0px;

                @media (max-width: 768px) {
                    top: 0px;  
                }
            }

            &:nth-of-type(5) {
                top: 0px;

                @media (max-width: 768px) {
                    top: 0px;
                }
            }

            &:nth-of-type(6) {
                top: 0;
            }

        }
    }
`

export default function EcosystemSection() {
  const { t, rota } = useIdioma(SOBRE_ES);
    const prefersReducedMotion = useReducedMotion();
    const itemEase: [number, number, number, number] = [0.16, 1, 0.3, 1];
    const interactiveMotion = prefersReducedMotion
        ? {}
        : {
              whileHover: {
                  scale: 1.04,
                  transition: { duration: 0.35, ease: itemEase },
              },
              whileTap: {
                  scale: 0.98,
                  transition: { duration: 0.15 },
              },
          };
    const containerVariants = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: prefersReducedMotion ? 0 : 0.18,
                delayChildren: prefersReducedMotion ? 0 : 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: prefersReducedMotion ? 0 : 12,
            scale: prefersReducedMotion ? 1 : 0.88,
            filter: prefersReducedMotion ? "blur(0px)" : "blur(2px)",
        },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            transition: {
                duration: prefersReducedMotion ? 0 : 1.1,
                ease: itemEase,
            },
        },
    };

    return <EcosystemContainer aria-label={t("Ecossistema Fast")}>
        <div className="bg" aria-hidden="true"></div>
        <motion.section
            className="ecosystem__container"
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.3, once: true }}
            variants={containerVariants}
            aria-label={t("Empresas do ecossistema Fast")}
        >
            {EMPRESAS.map(({ id, nome, logo, href }) => {
                const externo = href.startsWith("https://");
                const destino = rota(href);
                const ctaId = `sobre_ecossistema_${id}`;
                return (
                    <EcosystemLink
                        key={id}
                        className="ecosystem__container-item"
                        variants={itemVariants}
                        {...interactiveMotion}
                        href={destino}
                        target={externo ? "_blank" : undefined}
                        rel={externo ? "noopener noreferrer" : undefined}
                        aria-label={nome}
                        data-cta={ctaId}
                        onClick={() => trackCta(ctaId, destino, "sobre_ecossistema", nome)}
                    >
                        <PublicImage src={logo} alt="" />
                    </EcosystemLink>
                );
            })}
        </motion.section>
    </EcosystemContainer>
}
