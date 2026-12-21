"use client";
import Text from "@/components/ui/Text";
import PublicImage from "@/components/ui/PublicImage";
import styled from "@emotion/styled";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useIdioma } from "@/i18n/useIdioma";
import { SOBRE_ES } from "../es";
import CarrosselMobile from "@/components/ui/CarrosselMobile";

const WayContainer = styled.section`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 48px 0 72px;
    gap: 48px;

    @media (max-width: 768px) {
        padding: 24px 0 24px;
    }

    & .texts {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 32px;
        flex: 1;
        flex-direction: row;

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
    }

    & .trajectory {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 48px;
    }

    & .trajectory__desktop {
        width: 100%;
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 16px;

        &::before {
            content: "";
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            width: 2px;
            background-color: #f5f5f5;
            transform: translateX(-50%);
            pointer-events: none;
        }

        &-progress {
            position: absolute;
            top: 0;
            left: 50%;
            width: 2px;
            background-color: var(--color-dark);
            transform: translateX(-50%);
            height: 0%;
            z-index: 1;
            pointer-events: none;
        }

        &-item {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 96px minmax(0, 1fr);
            align-items: flex-start;
            gap: 12px;
            position: relative;
            margin-top: -160px;
        }

        &-item.is-last::after {
            content: "";
            position: absolute;
            left: 50%;
            top: 12px;
            bottom: 0;
            width: 4px;
            background: var(--color-bg);
            transform: translateX(-50%);
            z-index: 2;
            pointer-events: none;
        }

        &-item:first-of-type {
            margin-top: 0;
        }

        &-center {
            grid-column: 2;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0;
            z-index: 1;
            align-self: flex-start;
        }

        &-dot {
            width: 12px;
            height: 12px;
            border-radius: 999px;
            background-color: #f5f5f5;
            border: 1px solid #f5f5f5;
            box-shadow: 0 0 0 4px #fff;
            margin-top: 0;
            position: absolute;
            top: 0;
        }

        &-dot.is-active {
            background-color: var(--color-dark);
            border-color: var(--color-dark);
        }

        &-year {
            font-size: 16px;
            font-weight: 500;
            letter-spacing: -0.3px;
            color: #c5c5c5;
            font-family: var(--font-display);
            position: absolute;
            top: 28px;
            white-space: nowrap;
            display: none;
        }

        &-year.is-active {
            color: var(--color-dark);
        }

        &-year.is-left {
            right: calc(50% + 2px);
            rotate: 90deg;
        }

        &-year.is-right {
            left: calc(50% + 2px);
            rotate: 270deg;
        }

        &-card {
            display: flex;
            flex-direction: column;
            gap: 8px;
            align-self: flex-start;
            width: 100%;
            position: relative;
            z-index: 3;
        }

        &-card.is-left {
            grid-column: 1;
            justify-self: end;
        }

        &-card.is-right {
            grid-column: 3;
            justify-self: start;
        }

        &-title {
            font-size: 32px;
            font-weight: 500;
            color: var(--color-dark);
            line-height: 120%;
            letter-spacing: -0.5px;
            font-family: var(--font-display);
            margin-top: 8px;
        }

        &-text {
            font-size: 18px;
            line-height: 120%;
            letter-spacing: -0.2px;
            color: var(--color-muted);
            font-family: var(--font-display);
        }

        &-image {
            position: relative;
            border-radius: 12px;
            overflow: hidden;
            aspect-ratio: 6 / 3;
            background: #f5f5f5;
        }

        &-more {
            margin-top: 6px;
            font-size: 16px;
        }
    }

    & .trajectory__mobile {
        display: none;
    }

    & .trajectory__mobile-card {
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid var(--color-border);
        border-radius: 16px;
        background: var(--color-bg, #fff);
    }

    & .trajectory__mobile-image {
        position: relative;
        margin: 0;
        aspect-ratio: 6 / 3.4;
        background: #f5f5f5;
    }

    & .trajectory__mobile-body {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 18px 30px 24px;
    }

    & .trajectory__mobile-step {
        font-family: var(--font-body);
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: var(--color-muted);
    }

    & .trajectory__mobile-title {
        font-size: 21px;
        font-weight: 500;
        color: var(--color-dark);
        line-height: 120%;
        letter-spacing: -0.5px;
        font-family: var(--font-display);
    }

    & .trajectory__mobile-text {
        font-size: 15px;
        line-height: 135%;
        letter-spacing: -0.2px;
        color: var(--color-muted);
        font-family: var(--font-display);
    }

    @media (max-width: 768px) {

        & .trajectory {
            gap: 18px;
            padding: 0px;
        }

        & .trajectory__desktop {
            display: none;
        }

        & .timeline,
        & .trajectory__carousel {
            display: none;
        }

        /* o carrossel (globals.css) cuida do layout no celular */
    }
`

export default function WaySection() {
  const { t } = useIdioma(SOBRE_ES);
    const timeline = [
        {
            year: 1,
            title: t("Porque somos Fast"),
            description:
                t("Inovação pra gente não é tendência, é o jeito Fast de operar. Desde o início, estivemos no centro de um segmento que já nasceu moderno, e isso moldou tudo: os produtos que escolhemos, as parcerias que construímos e as soluções que entregamos pro mercado."),
            image: "/others/loja-da-fast-sistemas-construtivos.webp",
        },
        {
            year: 2,
            title: t("De Norte a Sul, O Brasil é Fast"),
            description:
                t("A Fast é o maior ecossistema de construção leve do Brasil, são mais de 45 unidades em 16 estados, construídas sobre um modelo consolidado que dá ao franqueado toda a estrutura pra crescer com segurança."),
            image: "/others/timeline-de-norte-a-sul.webp",
        },
        {
            year: 3,
            title: t("Aqui qualidade vem de Fábrica"),
            description:
                t("Qualidade não se promete, se fabrica. A Nova Metálica é a nossa fábrica de perfis de aço e é lá que a Fast controla cada detalhe do que chega à obra. Perfis de Drywall e Steel Frame, 100% normatizados, produzidos com aço nacional."),
            image: "/others/timeline-fabrica.webp",
        },
        {
            year: 4,
            title: t("O Futuro Já é o Nosso Presente"),
            description:
                t("A Fast não espera o mercado evoluir pra acompanhar. Cada produto no nosso mix, cada solução que oferecemos é escolhida com um critério claro: trazer o que há de mais moderno e eficiente pra dentro da obra."),
            image: "/others/convencao-da-fast-sistemas-construtivos.webp",
        },
        {
            year: 5,
            title: t("Casa com Cara de Casa. Isso é Fast Homes."),
            description:
                t("A Fast Homes nasceu pra transformar a forma de construir e morar. De chalés ideais pra aluguel de temporada a projetos personalizados do zero, cada casa é entregue com a eficiência do Steel Frame e o padrão de qualidade que só a Fast tem."),
            image: "https://imagedelivery.net/1n9Gwvykoj9c9m8C_4GsGA/df33b748-1460-46a4-e7cd-e8c9008e9000/public",
        },
        {
            year: 6,
            title: t("Fast Obras: a Parceira de Quem Não Pode Errar."),
            description:
                t("Projetos de grande porte não aceitam imprevisto. A Fast Obras foi criada pra isso: fornecemos material completo ou material com mão de obra para obras comerciais e corporativas, com segurança de fornecimento e padrão técnico do início ao fim."),
            image: "/others/obra-de-steel-frame.webp",
        },
        {
            year: 7,
            title: t("Steel Conecta: Conectando Quem Constrói a Quem Precisa."),
            description:
                t("Nem toda franquia começa com uma loja. A Steel Conecta liga profissionais que querem empreender na construção leve, com formação e suporte da Fast, aos clientes que precisam de mão de obra qualificada para construir com o padrão que sua obra exige."),
            image: "/others/timeline-steelconecta.webp",
        },
    ];

    const [activeIndex, setActiveIndex] = useState(0);
    const [activeProgress, setActiveProgress] = useState(0);
    const mobileItemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const desktopItemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const desktopContainerRef = useRef<HTMLDivElement | null>(null);
    const [desktopProgress, setDesktopProgress] = useState(0);
    const cardVariants = {
        hidden: (index: number) => ({
            opacity: 0,
            y: 40,
            scale: 0.96,
            rotate: index % 2 === 0 ? -2.5 : 2.5,
        }),
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            rotate: 0,
        },
    };

    const jumpVariants = {
        idle: { y: 0, scale: 1 },
        active: { y: -4, scale: 1.06 },
    };

    useEffect(() => {
        let ticking = false;

        const updateMobileProgress = () => {
            const items = mobileItemRefs.current.filter(Boolean) as HTMLDivElement[];
            if (!items.length) return;

            const viewportCenter = window.innerHeight * 0.5;
            let nextActiveIndex = 0;

            items.forEach((item, index) => {
                const rect = item.getBoundingClientRect();
                if (rect.top <= viewportCenter) {
                    nextActiveIndex = index;
                }
            });

            const activeItem = items[nextActiveIndex];
            if (activeItem) {
                const rect = activeItem.getBoundingClientRect();
                const start = rect.top + 12;
                const end = rect.bottom - 12;
                const rawProgress = (viewportCenter - start) / Math.max(end - start, 1);
                const clampedProgress = Math.min(Math.max(rawProgress, 0), 1);
                setActiveProgress(clampedProgress);
            }

            setActiveIndex(nextActiveIndex);
        };

        const updateDesktopProgress = () => {
            const container = desktopContainerRef.current;
            if (!container) return;

            const rect = container.getBoundingClientRect();
            const viewportCenter = window.innerHeight * 0.5;
            const start = rect.top;
            const end = rect.bottom;
            const rawProgress = (viewportCenter - start) / Math.max(end - start, 1);
            const clampedProgress = Math.min(Math.max(rawProgress, 0), 1);
            setDesktopProgress(clampedProgress * rect.height);

            const items = desktopItemRefs.current.filter(Boolean) as HTMLDivElement[];
            if (!items.length) return;
            let nextActiveIndex = 0;
            items.forEach((item, index) => {
                const itemRect = item.getBoundingClientRect();
                if (itemRect.top <= viewportCenter) {
                    nextActiveIndex = index;
                }
            });
            setActiveIndex(nextActiveIndex);
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const isMobile = window.matchMedia("(max-width: 768px)").matches;
                    if (isMobile) {
                        updateMobileProgress();
                    } else {
                        updateDesktopProgress();
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [timeline.length]);

    return (
        <WayContainer aria-label={t("Nossa trajetória")}>
            <header className="texts">
                <Text as="h2" className="texts__title fast-section-title" id="way-title">
                    {t("Há mais de 26 anos transformando inovação em construção")}
                </Text>
                <Text as="p" className="texts__description fast-lead">
                    {t("Com tecnologia, engenharia e solidez, a Fast impulsiona a evolução da construção leve no Brasil.")}
                </Text>
            </header>

            <section className="trajectory" aria-labelledby="way-title" role="list">
                <div className="trajectory__desktop" ref={desktopContainerRef}>
                    <span
                        className="trajectory__desktop-progress"
                        style={{
                            height: `${desktopProgress}px`,
                        }}
                        aria-hidden="true"
                    />
                    {timeline.map((item, index) => (
                        <div
                            key={item.year}
                            className={`trajectory__desktop-item ${index % 2 === 0 ? "is-left" : "is-right"} ${index === timeline.length - 1 ? "is-last" : ""}`}
                            ref={(el) => {
                                desktopItemRefs.current[index] = el;
                            }}
                            role="listitem"
                            aria-label={`${item.year}: ${item.title}`}
                        >
                            <motion.article
                                className={`trajectory__desktop-card ${index % 2 === 0 ? "is-left" : "is-right"}`}
                                custom={index}
                                variants={cardVariants}
                                initial="hidden"
                                animate={index <= activeIndex ? "visible" : "hidden"}
                                transition={{ type: "spring", stiffness: 140, damping: 20 }}
                            >
                                <figure className="trajectory__desktop-image">
                                    <PublicImage
                                        fill
                                        src={item.image}
                                        alt={`${t("Imagem do marco:")} ${item.title}`}
                                        style={{ objectFit: "cover" }}
                                        lightbox
                                    />
                                </figure>
                                <Text as="h3" className="trajectory__desktop-title">
                                    {item.title}
                                </Text>
                                <Text as="p" className="trajectory__desktop-text">
                                    {item.description}
                                </Text>
                            </motion.article>
                            <div className="trajectory__desktop-center">
                                <motion.span
                                    className={`trajectory__desktop-dot ${index <= activeIndex ? "is-active" : ""}`}
                                    aria-hidden="true"
                                    variants={jumpVariants}
                                    animate={index === activeIndex ? "active" : "idle"}
                                    key={`desktop-dot-${item.year}-${activeIndex}`}
                                    transition={{ type: "spring", stiffness: 240, damping: 18 }}
                                />
                                <motion.span
                                    className={`trajectory__desktop-year ${index <= activeIndex ? "is-active" : ""} ${index % 2 === 0 ? "is-left" : "is-right"}`}
                                    variants={jumpVariants}
                                    animate={index === activeIndex ? "active" : "idle"}
                                    key={`desktop-year-${item.year}-${activeIndex}`}
                                    transition={{ type: "spring", stiffness: 240, damping: 18 }}
                                    aria-hidden="true"
                                >
                                    {item.year}
                                </motion.span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Celular: carrossel com um marco por vez (setas e arrastar) */}
                <CarrosselMobile className="trajectory__mobile">
                    {timeline.map((item, index) => (
                        <article
                            key={item.year}
                            className="trajectory__mobile-card"
                            role="listitem"
                            aria-label={`${t("Etapa")} ${item.year}: ${item.title}`}
                        >
                            <figure className="trajectory__mobile-image">
                                <PublicImage
                                    fill
                                    src={item.image}
                                    alt={`${t("Imagem do marco:")} ${item.title}`}
                                    style={{ objectFit: "cover" }}
                                    lightbox
                                />
                            </figure>
                            <div className="trajectory__mobile-body">
                                <span className="trajectory__mobile-step">
                                    {t("Etapa")} {index + 1} / {timeline.length}
                                </span>
                                <Text as="h3" className="trajectory__mobile-title">
                                    {item.title}
                                </Text>
                                <Text as="p" className="trajectory__mobile-text">
                                    {item.description}
                                </Text>
                            </div>
                        </article>
                    ))}
                </CarrosselMobile>
            </section>
        </WayContainer>
    );
}