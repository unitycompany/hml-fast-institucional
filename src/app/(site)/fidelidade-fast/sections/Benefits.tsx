"use client";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState, useCallback } from "react";
import { openWithUtm } from "@/components/utm/UtmPersist";
import gsap from "gsap";
import { useIdioma } from "@/i18n/useIdioma";
import { FIDELIDADE_ES } from "../es";

/* ─── Entrance animations ─── */
const bannerEntrance1 = {
    hidden: { opacity: 0, x: 80, scale: 0.7 },
    visible: {
        opacity: 1, x: 0, scale: 1,
        transition: { type: "spring" as const, stiffness: 80, damping: 14, delay: 0.3 },
    },
};

const bannerEntrance2 = {
    hidden: { opacity: 0, x: -80, scale: 0.7 },
    visible: {
        opacity: 1, x: 0, scale: 1,
        transition: { type: "spring" as const, stiffness: 80, damping: 14, delay: 0.6 },
    },
};

const mockupEntrance = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
        opacity: 1, y: 0, scale: 1,
        transition: { type: "spring" as const, stiffness: 60, damping: 16, delay: 0.1 },
    },
};

const textEntrance = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number], delay: 0.15 * i },
    }),
};

/* ─── Particle / sparkle component ─── */
function Sparkle({ delay, x, y, color }: { delay: number; x: string; y: string; color: string }) {
    return (
        <motion.div
            style={{
                position: "absolute",
                left: x,
                top: y,
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: color,
                pointerEvents: "none",
                zIndex: 5,
            }}
            animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                y: [0, -20, -40],
            }}
            transition={{
                duration: 2.5,
                repeat: Infinity,
                delay,
                ease: "easeOut",
            }}
        />
    );
}

/* ─── Interactive product image with GSAP ─── */
function InteractiveProduct({ src, alt, className }: { src: string; alt: string; className?: string }) {
    const imgRef = useRef<HTMLImageElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = useCallback(() => {
        setIsHovered(true);
        if (!imgRef.current) return;
        gsap.killTweensOf(imgRef.current);
        gsap.to(imgRef.current, {
            scale: 1.15,
            rotate: "+=8",
            duration: 0.4,
            ease: "back.out(2)",
        });
    }, []);

    const handleMouseLeave = useCallback(() => {
        setIsHovered(false);
        if (!imgRef.current) return;
        gsap.to(imgRef.current, {
            scale: 1,
            rotate: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.4)",
        });
    }, []);

    const handleClick = useCallback(() => {
        if (!imgRef.current) return;
        /* Surprise wiggle + bounce */
        gsap.timeline()
            .to(imgRef.current, { rotate: -12, duration: 0.1, ease: "power2.in" })
            .to(imgRef.current, { rotate: 12, duration: 0.1 })
            .to(imgRef.current, { rotate: -8, duration: 0.1 })
            .to(imgRef.current, { rotate: 8, duration: 0.08 })
            .to(imgRef.current, { rotate: 0, scale: 1.2, duration: 0.15, ease: "back.out(3)" })
            .to(imgRef.current, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    }, []);

    return (
        <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading="lazy"
            className={className}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            style={{ cursor: "pointer", transition: "filter 0.3s" , filter: isHovered ? "drop-shadow(0 4px 20px rgba(255,202,0,0.5))" : "none" }}
        />
    );
}

/* Glow + float are in CSS keyframes below */

const Container = styled.section`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 100%;
    gap: 24px;

    /* Infinite float + glow keyframes for banners */
    @keyframes floatBanner1 {
        0%, 100% { translate: 0 0; rotate: 6deg; }
        25% { translate: 0 -10px; rotate: 8deg; }
        50% { translate: 0 0; rotate: 6deg; }
        75% { translate: 0 8px; rotate: 4deg; }
    }

    @keyframes floatBanner2 {
        0%, 100% { translate: 0 0; rotate: -6deg; }
        25% { translate: 0 8px; rotate: -4deg; }
        50% { translate: 0 0; rotate: -6deg; }
        75% { translate: 0 -10px; rotate: -8deg; }
    }

    @keyframes glowYellow {
        0%, 100% { box-shadow: 0 0 40px rgba(0,0,0,0.2); }
        50% { box-shadow: 0 0 60px rgba(255,202,0,0.35); }
    }

    @keyframes glowRed {
        0%, 100% { box-shadow: 0 0 40px rgba(0,0,0,0.2); }
        50% { box-shadow: 0 0 60px rgba(210,18,23,0.35); }
    }

    & .benefits__content {
        width: 100%;
        flex-direction: row;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 96px;

        @media (max-width: 768px) {
            flex-direction: column;    
            height: auto;
            gap: 24px;
        }

        &:nth-child(2) {
            flex-direction: row-reverse;

            @media (max-width: 768px) {
                flex-direction: column;
            }
        }

        &-image {
            flex: 1;
            height: 520px;
            position: relative;
            overflow: hidden;

            @media (max-width: 768px) {
                flex: none;
                height: 380px;
                width: 100%;
            }

            & .bg {
                position: absolute;
                top: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 100%;
                height: 100%;
                z-index: -1;
                border-radius: 48px;
                overflow: hidden;

                @media (max-width: 768px) {
                    width: 100%;
                    border-radius: 24px;
                }

                &__1 {
                    opacity: 0.4;
                    width: 400px;
                    height: 400px;
                    position: absolute;
                    left: 0%;
                    top: 200px;
                    transform: rotate(2deg);
                    transform-origin: top left;
                    background: linear-gradient(#D11218, transparent);
                    border-radius: 48px;
                    filter: blur(125px);

                    @media (max-width: 768px) {
                        top: 150px;
                        width: 300px;
                        height: 300px;
                    }   
                }

                &__2 {
                    opacity: 0.4;
                    width: 300px;
                    height: 300px;
                    position: absolute;
                    left: 60%;
                    top: 400px;
                    transform: rotate(20deg);
                    transform-origin: top left;
                    background: linear-gradient(#FFCA00, transparent);
                    border-radius: 48px;
                    filter: blur(125px);

                    @media (max-width: 768px) {
                        top: 300px;
                        width: 200px;
                        height: 200px;
                    }
                }
            }

            & > img {
                width: auto;
                height: 600px;
                left: 50%;
                bottom: -140px;
                translate: -50% 0;
                position: absolute;

                @media (max-width: 768px) {
                    height: 420px;
                }
            }

            &-image-2 {
                rotate: -6deg;
                left: 35%!important;

                @media (max-width: 768px) {
                    bottom: -60px!important;
                    height: 380px!important;
                }
            }

            &-image-3 {
                rotate: 6deg;
                left: 65%!important;

                @media (max-width: 768px) {
                    bottom: -100px!important;
                    height: 380px!important;
                }
            }

            &-banner__1 {
                width: auto;
                position: absolute;
                right: 5%;
                top: 20%;
                border: 4px solid #f5f5f5;
                background-color: var(--color-bg);
                border-radius: 24px;
                padding: 4px;
                display: flex;
                flex-direction: row;
                align-items: center;
                justify-content: center;
                gap: 0;
                box-shadow: 0 0 40px rgba(0, 0, 0, 0.2);
                z-index: 4;
                animation: floatBanner1 6s ease-in-out infinite, glowYellow 3s ease-in-out infinite;

                @media (max-width: 768px) {
                    flex-direction: column;
                    padding: 2px;
                    top: 10%;
                    right: 10%;
                }


                &-products {
                    width: 100px;
                    height: 110px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 24px;
                    padding: 12px 24px;
                    border-radius: 16px 0px 0 16px;
                    background: linear-gradient(90deg, #FFCA00, transparent);

                    @media (max-width: 768px) {
                        width: 100%;
                        height: 90px;
                        background: linear-gradient(180deg, #FFCA00, transparent);
                        border-radius: 16px 16px 0 0;
                    }

                    & > img {
                        width: 120px;
                        height: 100%;
                        object-fit: contain;

                        @media (max-width: 768px) {
                            width: 70px;
                            height: 80px;
                        }
                    }
                }

                &-infos {
                    padding: 8px 8px 8px 6px;
                    width: 180px;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: center;
                    gap: 8px;

                    @media (max-width: 768px) {
                        width: auto;
                        align-items: center;
                    }

                    &-promotion {
                        font-size: 12px;
                        font-weight: 500;
                        letter-spacing: -0.5px;
                        color: var(--color-dark);
                        font-family: var(--font-display);
                        color: var(--color-muted);
                        margin-bottom: -6px;
                    }

                    &-title {
                        font-size: 28px;
                        line-height: 100%;
                        font-weight: 500;
                        letter-spacing: -3px;
                        text-transform: uppercase;
                        font-family: monospace;
                        color: #FFCA00;

                        @media (max-width: 768px) {
                            font-size: 20px;
                            letter-spacing: -1px;
                        }
                    }

                    &-description {
                        font-size: 14px;
                        line-height: 120%;
                        font-weight: 400;
                        letter-spacing: -0.5px;
                        color: var(--color-muted);
                        font-family: var(--font-display);
                        
                        @media (max-width: 768px) {
                            display: none;
                        }

                        & > strong {
                            font-weight: 600;
                            color: var(--color-dark);
                        }
                    }
                }
            }

            &-banner__2 {
                width: auto;
                position: absolute;
                left: 5%;
                top: 60%;
                border: 4px solid #f5f5f5;
                background-color: var(--color-bg);
                border-radius: 24px;
                padding: 4px;
                display: flex;
                flex-direction: row;
                align-items: center;
                justify-content: center;
                gap: 0;
                box-shadow: 0 0 40px rgba(0, 0, 0, 0.2);
                z-index: 4;
                animation: floatBanner2 7s ease-in-out infinite, glowRed 3.5s ease-in-out infinite;

                @media (max-width: 768px) {
                    flex-direction: column;
                    padding: 2px;
                    top: 50%;
                    left: 10%;
                }

                &-products {
                    width: 100px;
                    height: 110px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 24px;
                    padding: 12px 24px;
                    border-radius: 16px 0px 0 16px;
                    background: linear-gradient(90deg, #D21217, transparent);

                    @media (max-width: 768px) {
                        width: 100%;
                        height: 90px;
                        background: linear-gradient(180deg, #D21217, transparent);
                        border-radius: 16px 16px 0 0;    
                    }

                    & > img {
                        width: 100px;
                        height: 100%;
                        object-fit: contain;

                        @media (max-width: 768px) {
                            width: 70px;
                            height: 80px;
                        }
                    }
                }

                &-infos {
                    padding: 8px 8px 8px 6px;
                    width: 180px;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: center;
                    gap: 8px;

                    @media (max-width: 768px) {
                        width: auto;
                        align-items: center;
                    }

                    &-promotion {
                        font-size: 12px;
                        font-weight: 500;
                        letter-spacing: -0.5px;
                        color: var(--color-dark);
                        font-family: var(--font-display);
                        color: var(--color-muted);
                        margin-bottom: -6px;
                    }

                    &-title {
                        font-size: 28px;
                        line-height: 100%;
                        font-weight: 500;
                        letter-spacing: -3px;
                        text-transform: uppercase;
                        font-family: monospace;
                        color: #D21217;

                        @media (max-width: 768px) {
                            font-size: 22px;
                            letter-spacing: -1px;
                        }
                    }

                    &-description {
                        font-size: 14px;
                        line-height: 120%;
                        font-weight: 400;
                        letter-spacing: -0.5px;
                        color: var(--color-muted);
                        font-family: var(--font-display);

                        @media (max-width: 768px) {
                            display: none;
                        }
                        
                        & > strong {
                            font-weight: 600;
                            color: var(--color-dark);
                        }
                    }
                }
            }

        }

        &-texts {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            flex: 1;
            gap: 24px;

            @media (max-width: 768px) {
                gap: 16px;
            }

            &-promotion {
                margin-bottom: -12px;
                padding: 4px 12px;
                font-size: 14px;
                font-weight: 600;
                color: #ffffff;
                background-color: #FFCA00;
                border-radius: 999px;
                text-transform: uppercase;

                @media (max-width: 768px) {
                    margin-bottom: -4px;
                }
            }

            &-title {
                font-size: 38px;
                line-height: 110%;
                font-weight: 500;
                letter-spacing: -1px;
                color: var(--color-dark);
                font-family: var(--font-display);
                max-width: 600px;

                @media (max-width: 768px) {
                    font-size: 28px;
                }
            }

            &-description {
                font-size: 18px;
                line-height: 120%;
                font-weight: 400;
                letter-spacing: -0.5px;
                color: var(--color-muted);
                font-family: var(--font-display);
                max-width: 450px;

                @media (max-width: 768px) {
                    font-size: 16px;
                }
            }
        }
    }
`

export default function BenefitsSection () {
  const { t } = useIdioma(FIDELIDADE_ES);
    const section1Ref = useRef<HTMLDivElement>(null);
    const section2Ref = useRef<HTMLDivElement>(null);
    const isInView1 = useInView(section1Ref, { once: true, margin: "-100px" });
    const isInView2 = useInView(section2Ref, { once: true, margin: "-100px" });

    /* Background blob refs */
    const blob1Ref = useRef<HTMLDivElement>(null);
    const blob2Ref = useRef<HTMLDivElement>(null);
    const blob3Ref = useRef<HTMLDivElement>(null);
    const blob4Ref = useRef<HTMLDivElement>(null);

    /* Text block refs for scroll */
    const texts1Ref = useRef<HTMLDivElement>(null);
    const texts2Ref = useRef<HTMLDivElement>(null);

    const ctxRef = useRef<ReturnType<typeof gsap.context> | null>(null);

    /* GSAP ScrollTrigger – smooth scroll-linked parallax */
    useEffect(() => {
        let cancelled = false;

        (async () => {
            const [{ default: g }, { ScrollTrigger }] = await Promise.all([
                import("gsap"),
                import("gsap/ScrollTrigger"),
            ]);
            if (cancelled) return;
            g.registerPlugin(ScrollTrigger);

            if (ctxRef.current) ctxRef.current.revert();

            ctxRef.current = g.context(() => {
                /* ── Section 1 blobs drift on scroll ── */
                [blob1Ref.current, blob2Ref.current].filter(Boolean).forEach((b, i) => {
                    g.to(b!, {
                        yPercent: 15 + i * 8,
                        xPercent: 6 - i * 5,
                        ease: "none",
                        scrollTrigger: {
                            trigger: section1Ref.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.2,
                        },
                    });
                });

                /* ── Section 2 blobs drift on scroll ── */
                [blob3Ref.current, blob4Ref.current].filter(Boolean).forEach((b, i) => {
                    g.to(b!, {
                        yPercent: 12 + i * 10,
                        xPercent: -5 + i * 6,
                        ease: "none",
                        scrollTrigger: {
                            trigger: section2Ref.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.2,
                        },
                    });
                });

                /* ── Texts gentle lift on scroll ── */
                [texts1Ref.current, texts2Ref.current].filter(Boolean).forEach((el) => {
                    g.fromTo(el!, { y: 30 }, {
                        y: -15,
                        ease: "none",
                        scrollTrigger: {
                            trigger: el!,
                            start: "top 90%",
                            end: "bottom 20%",
                            scrub: 0.8,
                        },
                    });
                });
            });
        })();

        return () => {
            cancelled = true;
            if (ctxRef.current) ctxRef.current.revert();
        };
    }, []);

    return <Container>
        {/* ═══ SECTION 1: Prêmios ═══ */}
        <aside className="benefits__content" ref={section1Ref}>
            <motion.div
                className="benefits__content-image"
                initial="hidden"
                animate={isInView1 ? "visible" : "hidden"}
            >
                <div className="bg">
                    <div className="bg__1" ref={blob1Ref}></div>
                    <div className="bg__2" ref={blob2Ref}></div>
                </div>

                {/* Sparkles */}
                <Sparkle delay={0} x="20%" y="30%" color="#FFCA00" />
                <Sparkle delay={0.8} x="70%" y="20%" color="#D21217" />
                <Sparkle delay={1.6} x="50%" y="60%" color="#FFCA00" />
                <Sparkle delay={2.2} x="30%" y="70%" color="#ffffff" />

                {/* Mockup image with entrance */}
                <motion.img
                    src="/mockups/sistema-de-fidelidade-premios-fast-sistemas-construtivos-2.webp"
                    alt={t("Imagem ilustrativa de prêmios do sistema de fidelidade")}
                    title={t("Prêmios do sistema de fidelidade")}
                    loading="lazy"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring" as const, stiffness: 60, damping: 16, delay: 0.1 }}
                />

                {/* Banner 1: entrance + hover (float+glow via CSS) */}
                <motion.div
                    className="benefits__content-image-banner__1"
                    variants={bannerEntrance1}
                    initial="hidden"
                    animate={isInView1 ? "visible" : "hidden"}
                    whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                >
                    <aside className="benefits__content-image-banner__1-products">
                        <InteractiveProduct src="/products/parafusadeira.webp" alt={t("Imagem do prêmio: Parafusadeira")} />
                    </aside>
                    <main className="benefits__content-image-banner__1-infos">
                        <Text as="span" className="benefits__content-image-banner__1-infos-promotion">
                            {t("Resgate agora")}
                        </Text>
                        <Text as="h2" className="benefits__content-image-banner__1-infos-title">
                            {t("Disponível")}
                        </Text>
                        <Text as="p" className="benefits__content-image-banner__1-infos-description">
                            {t("Prêmio renomado ")}<strong>{t("disponível")}</strong>{t(" para resgate imediato!")}
                        </Text>
                    </main>
                </motion.div>

                {/* Banner 2: entrance + hover (float+glow via CSS) */}
                <motion.div
                    className="benefits__content-image-banner__2"
                    variants={bannerEntrance2}
                    initial="hidden"
                    animate={isInView1 ? "visible" : "hidden"}
                    whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                >
                    <aside className="benefits__content-image-banner__2-products">
                        <InteractiveProduct src="/products/serra.webp" alt={t("Imagem do prêmio: Serra")} />
                    </aside>
                    <main className="benefits__content-image-banner__2-infos">
                        <Text as="span" className="benefits__content-image-banner__2-infos-promotion">
                            {t("Pegue o seu")}
                        </Text>
                        <Text as="h2" className="benefits__content-image-banner__2-infos-title">
                            {t("Resgate")}
                        </Text>
                        <Text as="p" className="benefits__content-image-banner__2-infos-description">
                            {t("Prêmio renomado ")}<strong>{t("disponível")}</strong>{t(" para resgate imediato!")}
                        </Text>
                    </main>
                </motion.div>
            </motion.div>

            {/* Texts with stagger entrance */}
            <main className="benefits__content-texts" ref={texts1Ref}>
                <motion.div custom={0} variants={textEntrance} initial="hidden" animate={isInView1 ? "visible" : "hidden"}>
                    <Text as="span" className="benefits__content-texts-promotion">
                        {t("Comprou, ganhou")}
                    </Text>
                </motion.div>
                <motion.div custom={1} variants={textEntrance} initial="hidden" animate={isInView1 ? "visible" : "hidden"}>
                    <Text as="h2" className="benefits__content-texts-title fast-section-title">
                        {t("Transforme cada compra em pontos para impulsionar a sua obra.")}
                    </Text>
                </motion.div>
                <motion.div custom={2} variants={textEntrance} initial="hidden" animate={isInView1 ? "visible" : "hidden"}>
                    <Text as="p" className="benefits__content-texts-description fast-lead">
                        {t("Acumule pontos e troque por ferramentas, descontos e outras vantagens para turbinar a sua obra. É a Fast valorizando seu investimento e garantindo mais economia para o seu projeto.")}
                    </Text>
                </motion.div>
                <motion.div custom={3} variants={textEntrance} initial="hidden" animate={isInView1 ? "visible" : "hidden"}>
                    <Button variant="outline" className="benefits__content-texts-button" onClick={() => openWithUtm("https://fidelidade.fastsistemasconstrutivos.com.br/?tab=cadastro", "_blank", "noopener,noreferrer", { id: "fidelidade_beneficios_cadastro", local: "beneficios", label: "Cadastro Fidelidade" })}>
                        {t("Cadastre-se e Ganhe Pontos")}
                    </Button>
                </motion.div>
            </main>
        </aside>

        {/* ═══ SECTION 2: Ecossistema ═══ */}
        <aside className="benefits__content" ref={section2Ref}>
            <motion.div
                className="benefits__content-image"
                initial="hidden"
                animate={isInView2 ? "visible" : "hidden"}
            >
                <div className="bg">
                    <div className="bg__1" ref={blob3Ref}></div>
                    <div className="bg__2" ref={blob4Ref}></div>
                </div>

                <Sparkle delay={0.3} x="25%" y="40%" color="#202452" />
                <Sparkle delay={1.2} x="65%" y="25%" color="#FFCA00" />
                <Sparkle delay={2} x="45%" y="65%" color="#202452" />

                <motion.img
                    src="/mockups/sistema-de-fidelidade-premios-fast-sistemas-construtivos-3.webp"
                    alt={t("Imagem ilustrativa de prêmios do sistema de fidelidade")}
                    title={t("Prêmios do sistema de fidelidade")}
                    loading="lazy"
                    className="benefits__content-image-image-2"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isInView2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                    transition={{ type: "spring" as const, stiffness: 60, damping: 14, delay: 0.2 }}
                />
                <motion.img
                    src="/mockups/ecommerce-fast-sistemas-construtivos.webp"
                    alt={t("Imagem ilustrativa de prêmios do sistema de fidelidade")}
                    title={t("Prêmios do sistema de fidelidade")}
                    loading="lazy"
                    className="benefits__content-image-image-3"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isInView2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                    transition={{ type: "spring" as const, stiffness: 60, damping: 14, delay: 0.4 }}
                />
            </motion.div>

            <main className="benefits__content-texts" ref={texts2Ref}>
                <motion.div custom={0} variants={textEntrance} initial="hidden" animate={isInView2 ? "visible" : "hidden"}>
                    <Text as="span" className="benefits__content-texts-promotion" style={{ backgroundColor: '#202452'}}>
                        {t("Força nacional")}
                    </Text>
                </motion.div>
                <motion.div custom={1} variants={textEntrance} initial="hidden" animate={isInView2 ? "visible" : "hidden"}>
                    <Text as="h2" className="benefits__content-texts-title fast-section-title">
                        {t("Onde tem obra, tem Fast. E onde tem Fast, você ganha mais.")}
                    </Text>
                </motion.div>
                <motion.div custom={2} variants={textEntrance} initial="hidden" animate={isInView2 ? "visible" : "hidden"}>
                    <Text as="p" className="benefits__content-texts-description fast-lead">
                        {t("Toda a estrutura do maior ecossistema de construção leve do Brasil para você pontuar e resgatar prêmios. A parceria certa para sua obra decolar com lucro e segurança.")}
                    </Text>
                </motion.div>
                <motion.div custom={3} variants={textEntrance} initial="hidden" animate={isInView2 ? "visible" : "hidden"}>
                    <Button variant="outline" className="benefits__content-texts-button" onClick={() => openWithUtm("https://fidelidade.fastsistemasconstrutivos.com.br/?tab=cadastro", "_blank", "noopener,noreferrer", { id: "fidelidade_beneficios_cadastro_2", local: "beneficios", label: "Cadastro Fidelidade" })}>
                        {t("Cadastre-se e Ganhe Pontos")}
                    </Button>
                </motion.div>
            </main>
        </aside>
    </Container>
}