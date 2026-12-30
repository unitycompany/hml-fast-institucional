"use client";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import ExportedImage from "next-image-export-optimizer";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSectionMotion } from "@/utils/motion";

import { openLightbox } from "@/components/ui/Lightbox";
const EcosystemSectionContainer = styled(motion.section)`
    width: 100%;
    height: auto;
    padding: 48px 0;
    margin-top: 16px;

    /* Faixa cinza-clara de ponta a ponta atrás do mapa (tira o excesso de branco).
       A sombra pinta a faixa sem mudar a largura da seção; o clip-path corta em cima e embaixo. */
    background: #F4F4F4;
    box-shadow: 0 0 0 100vmax #F4F4F4;
    clip-path: inset(0 -100vmax);

    /* No celular a imagem fica dentro das margens do site (não de ponta a ponta): aparece inteira,
       sem as bordas da arte cortadas, e um pouco menor */
    @media (max-width: 768px) {
        padding: 28px 0;
    }

    /* temas escuro/alto contraste da acessibilidade: sem a faixa clara */
    html:is([data-a11y-theme="dark"], [data-a11y-theme="high-contrast"]) & {
        background: transparent;
        box-shadow: none;
    }

    & .map {
        position: relative;
        width: 100%;
        height: auto;
        overflow: visible;
    }

    & .map > picture {
        display: block;
        width: 100%;
    }

    & .map > picture > img {
        display: block;
        width: 100%;
        max-width: 100%;
        height: auto;
        object-fit: contain;
        object-position: center;
        /* o fundo branco da arte assume a cor da faixa (sem retângulo branco em volta) */
        mix-blend-mode: multiply;

        @media (max-width: 768px) {
            border-radius: var(--radius-imagem, 20px);
        }
    }

    /* Imagem horizontal no PC, vertical no celular */
    & .map img.eco--celular { display: none; }

    @media (max-width: 768px) {
        & .map img.eco--pc { display: none; }
        & .map img.eco--celular { display: block; }
    }

        & .hotspot {
            position: absolute;
            z-index: 2;
            cursor: pointer;
            box-sizing: border-box;

            /* Buffer invisível pra manter o hover ao mover até o tooltip */
            &::after {
                content: "";
                position: absolute;
                left: 0;
                top: 100%;
                width: 100%;
                height: 12px;
            }
        }

        & .hotspot__tooltip {
            position: absolute;
            top: calc(100% + 10px);
            left: 50%;
            z-index: 3;
            background-color: var(--color-bg);
            border: 1px solid var(--color-border);
            border-radius: 16px;
            display: flex;
            padding: 4px;
            width: auto;
            color: var(--color-fg);
            font-family: var(--font-body);
            opacity: 0;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1) ;
            gap: 12px;
            pointer-events: none;
            transform: translateX(-50%) translateY(8px);
            transition:
            opacity var(--dur-normal) var(--ease-standard) 2s,
            transform var(--dur-normal) var(--ease-standard) 2s;
        }

        & .hotspot__media {
            display: flex;
            align-items: center;
            justify-content: center;

            & > img {
                width: 120px;
                height: 120px;
                object-fit: cover;
                border-radius: 12px;
            }
        }

        & .hotspot__content {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: space-between;
            width: 180px;
            gap: 4px;
            padding: 4px 0;
            
            & .hotspot__title {
                font-size: 20px;
                font-weight: 500;
                letter-spacing: -1.5px;
            }

            & .hotspot__desc {
                font-size: 14px;
                color: var(--color-muted);
                line-height: 1.2;
            }

            & .hotspot__cta {
                background-color: transparent;
                color: var(--color-dark);
                border: 1px solid var(--color-dark);
                font-size: 14px;
                transition: all 0.0850s ease-out;
                padding: 8px 14px;
                border-radius: 999px;
                position: relative;

                &::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    border-radius: var(--radius-all);
                    transition: all 0.1250s ease-out;
                    background-color: transparent;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                    width: calc(100% - 4px);
                    height: calc(100% - 4px);
                }

                &:hover {
                    color: var(--color-bg);
                }

                &:hover::before {
                    z-index: -1;
                    background-color: var(--color-dark);
                }
            }
        }

        /* Desktop only: abre e fecha apenas por hover */
        @media (hover: hover) and (pointer: fine) {
                & .hotspot:hover .hotspot__tooltip {
                        opacity: 1;
                        pointer-events: auto;
                        transform: translateX(-50%) translateY(-50%);
                        transition:
                    opacity var(--dur-normal) var(--ease-standard) 0s,
                transform var(--dur-normal) var(--ease-standard) 0s;
                }
        }

        @media (max-width: 768px) {
                & .hotspot {
                        display: none;
                }

                & .hotspot__tooltip {
                        min-width: 200px;
                }
        }
`

export default function EcosystemSection() {
    const { t } = useIdioma();
    const sectionMotion = useSectionMotion();
    const hotspots = [
        {
            id: "nova-metalica",
            left: 4,
            top: 8,
            width: 30,
            height: 30,
            title: "Nova Metálica",
            description: "Aço leve direto da fábrica com os melhores preços.",
            image: "/others/nova_m.avif",
            href: "/",
            cta: "Saiba mais",
        },
        {
            id: "unity",
            left: 30,
            top: 68,
            width: 16,
            height: 26,
            title: "Unity Company",
            description: "Inteligência e tráfego gerando demanda real.",
            image: "/others/unity_company.webp",
            href: "/",
            cta: "Ver detalhes",
        },
        {
            id: "fast-franquias",
            left: 63,
            top: 8,
            width: 33,
            height: 28,
            title: "Fast Franquias",
            description: "Mais de 50 unidades da Fast pelo Brasil.",
            image: "/franchising/fachada-de-uma-franquia-da-fast-sistemas-construtivos.webp",
            href: "/",
            cta: "Conhecer",
        },
        {
            id: "fast-sistemas",
            left: 38,
            top: 36,
            width: 30,
            height: 28,
            title: "Fast Sistemas",
            description: "Líder do mercado de construção a seco.",
            image: "/others/loja-da-fast-sistemas-construtivos.webp",
            href: "/",
            cta: "Saiba mais",
        },
        {
            id: "steel-conecta",
            left: 8,
            top: 52,
            width: 22,
            height: 30,
            title: "Steel Conecta",
            description: "Faça parte do ecossistema Fast agora mesmo.",
            image: "/others/steel_conecta.avif",
            href: "/",
            cta: "Abrir",
        },
        {
            id: "fast-homes",
            left: 70,
            top: 58,
            width: 26,
            height: 36,
            title: "Fast Homes",
            description: "Do projeto às chaves, sua casa está aqui!.",
            image: "/others/fast_homes.avif",
            href: "/",
            cta: "Ver",
        },
    ] as const;

    return <EcosystemSectionContainer aria-label={t("Ecossistema Fast Sistemas Construtivos")} {...sectionMotion}>
        <div className="map" role="img" aria-label={t("Mapa interativo do ecossistema Fast")}>
            {/* Mapa do ecossistema: exibido inteiro (tem legendas nas bordas); clique amplia */}
            <picture>
                    <ExportedImage
                            className="eco--pc"
                            src="/others/ecossistema-fast-estados.webp"
                            unoptimized
                            width={1672}
                            height={941}
                            alt={t("Ecossistema Fast: Max Steel, Fast Sistemas, Fast Franquias, Fast Distribuição e Atacado, LogExpress, Fast Obras, EcoFrame, Steel Conecta, Unity Company, Fast Homes, Fast Import e Loja Fast Paraguai")}
                            title={t("Ecossistema Fast")}
                            loading="lazy"
                            onClick={() => openLightbox('/others/ecossistema-fast-estados.webp', t('Ecossistema Fast: Max Steel, Fast Sistemas, Fast Franquias, Fast Distribuição e Atacado, LogExpress, Fast Obras, EcoFrame, Steel Conecta, Unity Company, Fast Homes, Fast Import e Loja Fast Paraguai'))}
                            style={{ cursor: "zoom-in" }}
                    />
                    <ExportedImage
                            className="eco--celular"
                            src="/others/ecossistema-fast-estados-celular.webp"
                            unoptimized
                            width={1026}
                            height={1750}
                            alt={t("Ecossistema Fast: Max Steel, Fast Sistemas, Fast Franquias, Fast Distribuição e Atacado, LogExpress, Fast Obras, EcoFrame, Steel Conecta, Unity Company, Fast Homes, Fast Import e Loja Fast Paraguai")}
                            title={t("Ecossistema Fast")}
                            loading="lazy"
                            onClick={() => openLightbox('/others/ecossistema-fast-estados-celular.webp', t('Ecossistema Fast: Max Steel, Fast Sistemas, Fast Franquias, Fast Distribuição e Atacado, LogExpress, Fast Obras, EcoFrame, Steel Conecta, Unity Company, Fast Homes, Fast Import e Loja Fast Paraguai'))}
                            style={{ cursor: "zoom-in" }}
                    />
            </picture>
        </div>

            {/* Pontos clicáveis do mapa antigo (desativados):
            {hotspots.map((hotspot) => (
                <div
                    key={hotspot.id}
                    className="hotspot"
                    role="button"
                    tabIndex={0}
                    aria-describedby={`tooltip-${hotspot.id}`}
                    aria-label={`Ver informações sobre ${hotspot.title}`}
                    style={{
                        left: `${hotspot.left}%`,
                        top: `${hotspot.top}%`,
                        width: `${hotspot.width}%`,
                        height: `${hotspot.height}%`,
                    }}
                >
                    <div className="hotspot__tooltip" id={`tooltip-${hotspot.id}`} role="tooltip" aria-hidden="true">
                        <div className="hotspot__media">
                            <PublicImage
                                src={hotspot.image}
                                alt={`Logo ${hotspot.title}`}
                                title={hotspot.title}
                            />
                        </div>
                        <div className="hotspot__content">
                            <p className="hotspot__title">{hotspot.title}</p>
                            <p className="hotspot__desc">{hotspot.description}</p>
                            <Link className="hotspot__cta" href={hotspot.href} aria-label={`${hotspot.cta} ${hotspot.title}`}>{hotspot.cta}</Link>
                        </div>
                    </div>
                </div>
            ))} */}
    </EcosystemSectionContainer>
}
