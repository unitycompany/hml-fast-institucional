"use client";
import React, { useRef, useEffect } from "react";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { contraparte } from "@/i18n/idioma";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr";
import CardServices from "./_components/CardServices";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";

const Container = styled.section`
    padding: 24px 0 48px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 48px;

    @media (max-width: 768px) {
        padding: 12px 0 24px 0;
    }

    & .about__header {
        width: 100%;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 48px;
        flex-direction: row;

        @media (max-width: 768px) {
            flex-direction: column;
            align-items: center;
            gap: 18px;
        }

        &-title {
            flex: 1;
            font-size: 38px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-dark);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 28px;
                text-align: center;
            }
        }

        &-container {
            flex: 1;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            flex-direction: column;
            gap: 16px;

            @media (max-width: 768px) {
                align-items: center;
                text-align: center;
                gap: 24px;
            }

            &-description {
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

            &-button {
                display: flex; 
                align-items: center;
                justify-content: center;
                gap: 8px;
                font-size: 16px;
                font-weight: 400;
                background-color: transparent;
                border: none;
                font-family: var(--font-display);
                color: var(--color-dark);
                cursor: pointer;

                & svg {
                    width: 18px;
                    height: 18px;
                }
            }
        }
    }

    & .about__grid {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 12px;

        & > * {
            min-width: 0;
        }

        /* Defaults: 3 colunas (33/33/33) */
        & > * {
            grid-column: span 4;
        }

        /* 1 item - 100% */
        &[data-count="1"] > * {
            grid-column: 1 / -1;
        }

        /* 2 itens - 50/50 */
        &[data-count="2"] > * {
            grid-column: span 6;
        }

        /* 3 itens - 33/33/33 (default) */

        /* 4 itens - 100% - 33/33/33 */
        &[data-count="4"] > :nth-of-type(1) {
            grid-column: 1 / -1;
        }
        &[data-count="4"] > :nth-of-type(n + 2) {
            grid-column: span 4;
        }

        /* 5 itens - 50/50 - 33/33/33 */
        &[data-count="5"] > :nth-of-type(-n + 2) {
            grid-column: span 6;
        }
        &[data-count="5"] > :nth-of-type(n + 3) {
            grid-column: span 4;
        }

        /* 6 itens - 33/33/33 - 33/33/33 (default) */

        @media (max-width: 768px) {
            grid-template-columns: 1fr;
            gap: 8px;

            /* Força 1 card por linha no mobile (sobrescreve regras por data-count) */
            & > *,
            &[data-count] > *,
            &[data-count] > :nth-of-type(n) {
                grid-column: 1 / -1;
            }
        }
    }
`

interface AboutServicePageProps {
    title: string;
    description: string;
    cards?: Array<{
        id?: string;
        imageUrl: string;
        service: string;
        subtitle: string;
        title: string;
        align?: string;
        href?: string;
        description?: string;
        borderRadiusDesktop?: string;
        borderRadiusMobile?: string;
    }>;
    children?: React.ReactNode;
}

export default function AboutServicePage({
    title,
    description,
    cards,
    children,
}: AboutServicePageProps) {
    const { t, rota, idioma } = useIdioma();
    const gridCount = cards?.length ?? React.Children.count(children);
    const pathname = usePathname();
    const basePath = (pathname || "").replace(/\/$/, "");
    // Em /es a página pode passar o id em português ("perfis"): a URL certa vem do mapa de rotas.
    const hrefDoId = (id: string) => {
        const caminho = `${basePath}/${id}`;
        if (idioma !== "es") return caminho;
        const pt = `${contraparte(basePath)}/${id}`;
        const es = rota(pt);
        return es !== pt ? es : caminho;
    };

    const gridRef = useRef<HTMLElement>(null);
    const ctxRef = useRef<ReturnType<typeof import('gsap')['gsap']['context']> | null>(null);

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        let ctx: ReturnType<typeof import('gsap')['gsap']['context']> | undefined;

        (async () => {
            const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
                import("gsap"),
                import("gsap/ScrollTrigger"),
            ]);
            gsap.registerPlugin(ScrollTrigger);

            // Limpa contexto anterior se existir
            if (ctxRef.current) {
                ctxRef.current.revert();
            }

            ctx = gsap.context(() => {
                gsap.fromTo(grid, 
                    {
                        scale: 0.9,
                    },
                    {
                        scale: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: grid,
                            start: "top bottom",
                            end: "top 40%",
                            scrub: 0.6,
                        }
                    }
                );
            }, grid);

            ctxRef.current = ctx;
        })();

        return () => {
            if (ctxRef.current) {
                ctxRef.current.revert();
                ctxRef.current = null;
            }
        };
    }, [pathname]); // Re-cria quando a rota muda

    return <Container aria-labelledby="about-section-title">
        <header className="about__header">
            <Text as="h2" className="about__header-title fast-section-title" id="about-section-title">
                {title}
            </Text>
            <div className="about__header-container">
                <Text as="p" className="about__header-container-description fast-lead">
                    {description}
                </Text>
                <Button variant="contact" aria-label={t("Fale com um especialista da Fast")} onClick={() => openContactConversionPopup({ buttonId: "servico_sobre_especialista", section: "sobre-servico", label: "Fale com um especialista" })}>
                    {t("Fale com um especialista")}
                </Button>
            </div>
        </header>
        <section
            ref={gridRef}
            className="about__grid"
            data-count={gridCount || undefined}
            aria-label={t("Serviços disponíveis")}
        >
            {children ??
                cards?.map((card, index) => {
                    const href = card.href ?? (card.id ? hrefDoId(card.id) : undefined);

                    return (
                        <article key={`${card.service}-${index}`}>
                            <CardServices
                                href={href}
                                imageUrl={card.imageUrl}
                                service={card.service}
                                subtitle={card.subtitle}
                                title={card.title}
                                align={card.align}
                                description={card.description}
                                borderRadiusDesktop={card.borderRadiusDesktop}
                                borderRadiusMobile={card.borderRadiusMobile}
                            />
                        </article>
                    );
                })}
        </section>
    </Container>
}