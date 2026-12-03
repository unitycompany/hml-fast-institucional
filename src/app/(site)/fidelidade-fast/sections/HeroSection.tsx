"use client";
import styled from "@emotion/styled";
import Text from "../../../../components/ui/Text";
import Button from "@/components/ui/Button";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState, useCallback } from "react";
import { openWithUtm } from "@/components/utm/UtmPersist";
import gsap from "gsap";
import { useIdioma } from "@/i18n/useIdioma";
import { FIDELIDADE_ES } from "../es";

/* ─── Entrance variants ─── */
const textEntrance = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1, y: 0,
        transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number], delay: 0.12 * i },
    }),
};

const bannerEntrance = (fromX: number, delay: number) => ({
    hidden: { opacity: 0, x: fromX, scale: 0.7 },
    visible: {
        opacity: 1, x: 0, scale: 1,
        transition: { type: "spring" as const, stiffness: 70, damping: 14, delay },
    },
});

const banner1Variants = bannerEntrance(-60, 0.5);
const banner2Variants = bannerEntrance(-40, 0.3);
const banner3Variants = bannerEntrance(60, 0.7);
const banner4Variants = bannerEntrance(60, 0.4);

/* ─── Sparkle ─── */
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

/* ─── Interactive product image ─── */
function InteractiveProduct({ src, alt, className, style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) {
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
            style={{ ...style, cursor: "pointer", transition: "filter 0.3s", filter: isHovered ? "drop-shadow(0 4px 20px rgba(255,202,0,0.5))" : "none" }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
        />
    );
}

/* ─── Animated counter with GSAP ─── */
function AnimatedCounter({ inView, onBannerClick }: { inView: boolean; onBannerClick: () => number }) {
  const { t } = useIdioma(FIDELIDADE_ES);
    const [points, setPoints] = useState(0);
    const [lastIncrement, setLastIncrement] = useState<{ id: number; value: number } | null>(null);
    const displayRef = useRef<HTMLSpanElement>(null);
    const currentVal = useRef(0);
    const incrementId = useRef(0);

    /* Auto-increment when in view */
    useEffect(() => {
        if (!inView) return;

        const interval = setInterval(() => {
            const inc = Math.floor(Math.random() * 901) + 100;
            incrementId.current++;
            setLastIncrement({ id: incrementId.current, value: inc });

            const from = currentVal.current;
            const to = from + inc;
            currentVal.current = to;

            gsap.fromTo(
                { val: from },
                { val: from },
                {
                    val: to,
                    duration: 1,
                    ease: "power2.out",
                    onUpdate() {
                        setPoints(Math.round(this.targets()[0].val));
                    },
                }
            );
        }, 3000);

        /* Kick off first increment after 1s */
        const timeout = setTimeout(() => {
            const inc = Math.floor(Math.random() * 901) + 100;
            incrementId.current++;
            setLastIncrement({ id: incrementId.current, value: inc });

            currentVal.current = inc;
            gsap.fromTo(
                { val: 0 },
                { val: 0 },
                {
                    val: inc,
                    duration: 1.2,
                    ease: "power2.out",
                    onUpdate() {
                        setPoints(Math.round(this.targets()[0].val));
                    },
                }
            );
        }, 800);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [inView]);

    const handleClick = useCallback(() => {
        const inc = Math.floor(Math.random() * 901) + 100;
        incrementId.current++;
        setLastIncrement({ id: incrementId.current, value: inc });

        const from = currentVal.current;
        const to = from + inc;
        currentVal.current = to;

        gsap.fromTo(
            { val: from },
            { val: from },
            {
                val: to,
                duration: 0.8,
                ease: "power2.out",
                onUpdate() {
                    setPoints(Math.round(this.targets()[0].val));
                },
            }
        );

        /* Bounce the number */
        if (displayRef.current) {
            gsap.fromTo(displayRef.current, { scale: 1.1 }, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" });
        }
    }, []);

    return (
        <div onClick={handleClick} style={{ cursor: "pointer", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
            <Text as="span" className="hero__content-banner__2-promotion">
                {t("Junte pontos")}
            </Text>
            <Text as="h2" className="hero__content-banner__2-numbers">
                <span ref={displayRef}>{points.toLocaleString("pt-BR")}</span>
            </Text>

            {/* Floating increment indicator */}
            {lastIncrement && (
                <motion.span
                    key={lastIncrement.id}
                    initial={{ opacity: 1, y: 0, scale: 1 }}
                    animate={{ opacity: 0, y: -40, scale: 1.1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    style={{
                        position: "absolute",
                        top: -10,
                        right: -10,
                        fontFamily: "monospace",
                        fontWeight: 600,
                        fontSize: 14,
                        color: "var(--color-dark)",
                        pointerEvents: "none",
                        letterSpacing: -0.5,
                        textShadow: "0 2px 8px rgba(0,0,0,0.2)",
                    }}
                >
                    +{lastIncrement.value.toLocaleString("pt-BR")}
                </motion.span>
            )}
        </div>
    );
}

const Container = styled.section`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: column;
    gap: 12px;
    padding: 96px 0 0 0 ;
    position: relative;
    
    @media (max-width: 768px) {
        padding: 24px 0 0 0;
    }

    /* ─── Infinite float keyframes ─── */
    @keyframes heroFloat1 {
        0%, 100% { translate: 0 0; rotate: -6deg; }
        25% { translate: 0 -8px; rotate: -8deg; }
        50% { translate: 0 0; rotate: -6deg; }
        75% { translate: 0 6px; rotate: -4deg; }
    }
    @keyframes heroFloat2 {
        0%, 100% { translate: 0 0; rotate: -6deg; }
        30% { translate: 0 8px; rotate: -4deg; }
        70% { translate: 0 -6px; rotate: -8deg; }
    }
    @keyframes heroFloat3 {
        0%, 100% { translate: 0 0; rotate: 6deg; }
        25% { translate: 0 -10px; rotate: 8deg; }
        50% { translate: 0 0; rotate: 6deg; }
        75% { translate: 0 8px; rotate: 4deg; }
    }
    @keyframes heroFloat4 {
        0%, 100% { translate: 0 0; rotate: 6deg; }
        35% { translate: 0 6px; rotate: 4deg; }
        65% { translate: 0 -8px; rotate: 8deg; }
    }
    @keyframes heroGlowYellow {
        0%, 100% { box-shadow: 0 0 40px rgba(0,0,0,0.1); }
        50% { box-shadow: 0 0 50px rgba(255,202,0,0.3); }
    }
    @keyframes heroGlowBlue {
        0%, 100% { box-shadow: 0 0 40px rgba(0,0,0,0.1); }
        50% { box-shadow: 0 0 50px rgba(8,150,209,0.3); }
    }
    @keyframes heroGlowNavy {
        0%, 100% { box-shadow: 0 0 40px rgba(0,0,0,0.1); }
        50% { box-shadow: 0 0 50px rgba(29,83,124,0.3); }
    }
    @keyframes heroPulseCounter {
        0%, 100% { box-shadow: 0 0 40px rgba(0,0,0,0.1); }
        50% { box-shadow: 0 0 60px rgba(255,202,0,0.4); }
    }

    & .bg {
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        width: calc(100% + 24px);
        height: 100%;
        z-index: -1;
        border-radius: 48px;
        overflow: hidden;

        @media (max-width: 768px) {
            width: 100%;
            border-radius: 24px;
        }

        &__1 {
            opacity: 0.6;
            width: 600px;
            height: 600px;
            position: absolute;
            left: 0%;
            top: 400px;
            transform: rotate(2deg);
            transform-origin: top left;
            background: linear-gradient(#2F9AC6, transparent);
            border-radius: 48px;
            filter: blur(125px);

            @media (max-width: 768px) {
                opacity: 0.3;
            }
        }

        &__2 {
            opacity: 0.6;
            width: 600px;
            height: 600px;
            position: absolute;
            left: 40%;
            top: 600px;
            transform: rotate(20deg);
            transform-origin: top left;
            background: linear-gradient(#F4B41F, transparent);
            border-radius: 48px;
            filter: blur(125px);

            @media (max-width: 768px) {
                opacity: 0.3;
            }
        }

        &__3 {
            opacity: 0.6;
            width: 600px;
            height: 600px;
            position: absolute;
            left: 80%;
            top: 600px;
            transform: rotate(40deg);
            transform-origin: top left;
            background: linear-gradient(#E94B3C, transparent);
            border-radius: 48px;
            filter: blur(125px);

            @media (max-width: 768px) {
                opacity: 0.3;
            }
        }
    }

    & .hero__texts {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        width: 100%;

        @media (max-width: 768px) {
            gap: 16px; 
        }

        &-title {
            max-width: 780px;
            text-align: center;
            font-size: 48px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-dark);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 28px;
            }
        }

        &-description {
            font-size: 18px;
            max-width: 600px;
            text-align: center;
            line-height: 120%;
            font-weight: 400;
            letter-spacing: -0.5px;
            color: var(--color-muted);
            font-family: var(--font-display);

            & > strong {
                font-weight: 600;
                color: var(--color-dark);
            }

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }

    & .hero__content {
        width: 100%;
        position: relative;
        overflow: hidden;
        height: 620px;

        @media (max-width: 768px) {
            height: 400px;    
        }

        & > img {
            position: absolute;
            left: 50%;
            top: 96px;
            translate: -50% 0;
            width: auto;
            height: 800px;

            @media (max-width: 768px) {
                top: 72px;
                height: 540px;
            }   
        }

        &-banner__1 {
            width: 280px;
            position: absolute;
            left: 10%;
            top: 40%;
            translate: 0 -50%;
            border: 4px solid #f5f5f5;
            background-color: var(--color-bg);
            border-radius: 24px;
            padding: 4px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0;
            box-shadow: 0 0 40px rgba(0, 0, 0, 0.1);
            animation: heroFloat1 6s ease-in-out infinite, heroGlowYellow 3s ease-in-out infinite;

            @media (max-width: 768px) {
                width: 140px;
                top: 50%;
                left: 50%;
                animation-name: heroFloat3, heroGlowYellow;
            }

            &-products {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 24px;
                padding: 24px 12px;
                border-radius: 16px 16px 0 0px;
                background: linear-gradient(180deg, #FFCA00, transparent);

                @media (max-width: 768px) {
                    padding: 12px 8px;
                }

                & > img:nth-child(2) {
                    @media (max-width: 768px) {
                        display: none;
                    }
                }

                & > img {
                    width: auto;
                    height: 100px;
                    object-fit: contain;

                    @media (max-width: 768px) {
                        height: 80px;
                    }
                }
            }

            &-infos {
                padding: 0 16px 16px 16px;
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                justify-content: center;
                gap: 8px;

                @media (max-width: 768px) {
                    align-items: center;
                    text-align: center;
                    padding: 0 2px 8px 2px;
                }

                &-promotion {
                    font-size: 14px;
                    font-weight: 500;
                    letter-spacing: -0.5px;
                    color: var(--color-dark);
                    font-family: var(--font-display);
                    color: var(--color-muted);
                    margin-bottom: -6px;

                    @media (max-width: 768px) {
                        font-size: 12px;
                        margin-bottom: -4px;
                    }   
                }

                &-title {
                    font-size: 42px;
                    line-height: 100%;
                    font-weight: 500;
                    letter-spacing: -3px;
                    text-transform: uppercase;
                    font-family: monospace;
                    color: #FFCA00;

                    @media (max-width: 768px) {
                        font-size: 20px;
                        letter-spacing: -2px;
                    }
                }

                &-description {
                    font-size: 16px;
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
            width: 200px;
            position: absolute;
            left: 30%;
            top: 15%;
            translate: 0 -50%;
            border: 4px solid #f5f5f5;
            background-color: var(--color-bg);
            border-radius: 24px;
            padding: 10px 0;
            display: flex;
            flex-direction: column;
            align-items: center!important;
            justify-content: center!important;
            gap: 8px;
            box-shadow: 0 0 40px rgba(0, 0, 0, 0.1);
            animation: heroFloat2 5.5s ease-in-out infinite, heroPulseCounter 2.5s ease-in-out infinite;

            @media (max-width: 768px) {
                top: 15%;
                left: 5%;
                width: auto;
                padding: 12px 24px;
            }

            &-promotion {
                font-size: 14px;
                font-weight: 500;
                letter-spacing: -0.5px;
                color: var(--color-muted);
                font-family: var(--font-display);
                text-align: center;
                width: 100%;

                @media (max-width: 768px) {
                    font-size: 12px;
                }
            }

            &-numbers {
                font-size: 56px;
                line-height: 100%;
                font-weight: 600;
                letter-spacing: -3px;
                color: var(--color-dark);
                font-family: var(--font-display);
                text-align: center;
                width: 100%;

                @media (max-width: 768px) {
                    font-size: 36px;
                    letter-spacing: -2px;
                }
            }
        }

        &-banner__3 {
            width: auto;
            position: absolute;
            right: 20%;
            top: 65%;
            translate: 0 -50%;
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
            animation: heroFloat3 7s ease-in-out infinite, heroGlowBlue 3s ease-in-out infinite;

            @media (max-width: 768px) {
                display: none;
            }

            &-products {
                width: 140px;
                height: 160px;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 24px;
                padding: 12px 24px;
                border-radius: 16px 0px 0 16px;
                background: linear-gradient(90deg, #0896D1, transparent);

                & > img {
                    width: 120px;
                    height: 100%;
                    object-fit: contain;
                }
            }

            &-infos {
                padding: 16px 16px 16px 12px;
                width: 200px;
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                justify-content: center;
                gap: 8px;

                &-promotion {
                    font-size: 14px;
                    font-weight: 500;
                    letter-spacing: -0.5px;
                    color: var(--color-dark);
                    font-family: var(--font-display);
                    color: var(--color-muted);
                    margin-bottom: -6px;
                }

                &-title {
                    font-size: 42px;
                    line-height: 100%;
                    font-weight: 500;
                    letter-spacing: -3px;
                    text-transform: uppercase;
                    font-family: monospace;
                    color: #0896D1;
                }

                &-description {
                    font-size: 16px;
                    line-height: 120%;
                    font-weight: 400;
                    letter-spacing: -0.5px;
                    color: var(--color-muted);
                    font-family: var(--font-display);
                    
                    & > strong {
                        font-weight: 600;
                        color: var(--color-dark);
                    }
                }
            }
        }

        &-banner__4 {
            width: 280px;
            position: absolute;
            right: 10%;
            top: 10%;
            translate: 0 -50%;
            border: 4px solid #f5f5f5;
            background-color: var(--color-bg);
            border-radius: 24px;
            padding: 4px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 0;
            animation: heroFloat4 6.5s ease-in-out infinite, heroGlowNavy 3.5s ease-in-out infinite;

            @media (max-width: 768px) {
                display: none;
            }

            &-products {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 24px;
                padding: 12px 12px;
                border-radius: 16px 16px 0 0px;
                background: linear-gradient(180deg, #1D537C, transparent);

                & > img {
                    width: auto;
                    height: 140px;
                    object-fit: contain;
                }
            }

            &-infos {
                padding: 0 16px 16px 16px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 8px;

                &-promotion {
                    font-size: 14px;
                    font-weight: 500;
                    letter-spacing: -0.5px;
                    color: var(--color-dark);
                    font-family: var(--font-display);
                    color: var(--color-muted);
                    margin-bottom: -6px;
                }

                &-title {
                    font-size: 42px;
                    line-height: 100%;
                    font-weight: 500;
                    letter-spacing: -3px;
                    text-transform: uppercase;
                    font-family: monospace;
                    color: #1D537C;
                }

                &-description {
                    font-size: 16px;
                    line-height: 120%;
                    font-weight: 400;
                    letter-spacing: -0.5px;
                    color: var(--color-muted);
                    text-align: center;
                    font-family: var(--font-display);
                    
                    & > strong {
                        font-weight: 600;
                        color: var(--color-dark);
                    }
                }
            }
        }
    }
`

interface HeroSectionProps {
}

export default function HeroSection({
}: HeroSectionProps) {
    const { t } = useIdioma(FIDELIDADE_ES);
  const sectionRef = useRef<HTMLDivElement>(null);
    const blob1Ref = useRef<HTMLDivElement>(null);
    const blob2Ref = useRef<HTMLDivElement>(null);
    const blob3Ref = useRef<HTMLDivElement>(null);
    const textsRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
    const ctxRef = useRef<ReturnType<typeof gsap.context> | null>(null);

    /* GSAP ScrollTrigger – smooth scroll-linked parallax */
    useEffect(() => {
        const container = sectionRef.current;
        if (!container) return;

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
                /* ── Blobs drift on scroll ── */
                const blobs = [blob1Ref.current, blob2Ref.current, blob3Ref.current].filter(Boolean) as HTMLDivElement[];
                blobs.forEach((b, i) => {
                    g.to(b, {
                        yPercent: 12 + i * 6,
                        xPercent: 5 - i * 4,
                        ease: "none",
                        scrollTrigger: {
                            trigger: container,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.2,
                        },
                    });
                });

                /* ── Texts fade out + shift up on scroll ── */
                if (textsRef.current) {
                    g.to(textsRef.current, {
                        y: -40,
                        opacity: 0.3,
                        ease: "none",
                        scrollTrigger: {
                            trigger: container,
                            start: "top top",
                            end: "40% top",
                            scrub: 0.8,
                        },
                    });
                }


            }, container);
        })();

        return () => {
            cancelled = true;
            if (ctxRef.current) ctxRef.current.revert();
        };
    }, []);

    return <Container ref={sectionRef}>
        <div className="bg">
            <div className="bg__1" ref={blob1Ref}></div>
            <div className="bg__2" ref={blob2Ref}></div>
            <div className="bg__3" ref={blob3Ref}></div>
        </div>

        <motion.aside
            className="hero__texts"
            ref={textsRef}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            <motion.div custom={0} variants={textEntrance}>
                <Text as="h1" className="hero__texts-title">
                    {t("Na Fast sua compra vale muito mais: compre e ganhe pontos na hora!")}
                </Text>
            </motion.div>
            <motion.div custom={1} variants={textEntrance}>
                <Text as="p" className="hero__texts-description">
                    {t("Faça seu cadastro em menos de 1 minuto e já garanta pontos na sua próxima compra.")}
                </Text>
            </motion.div>
            <motion.div custom={2} variants={textEntrance}>
                <Button variant="solid" className="hero__texts-button" onClick={() => openWithUtm("https://fidelidade.fastsistemasconstrutivos.com.br/?tab=cadastro", "_blank", "noopener,noreferrer", { id: "fidelidade_hero_cadastro", local: "hero", label: "Cadastro Fidelidade" })}>
                    {t("Cadastre-se e Ganhe Pontos")}
                </Button>
            </motion.div>
        </motion.aside>

        <main className="hero__content" style={{ position: "relative" }}>
            {/* Sparkles */}
            <Sparkle delay={0} x="10%" y="15%" color="#FFCA00" />
            <Sparkle delay={0.8} x="85%" y="20%" color="#2563EB" />
            <Sparkle delay={1.6} x="50%" y="8%" color="#FFCA00" />
            <Sparkle delay={2.2} x="20%" y="75%" color="#1E3A5F" />
            <Sparkle delay={3.0} x="75%" y="80%" color="#2563EB" />
            <Sparkle delay={1.2} x="90%" y="50%" color="#FFCA00" />

            {/* Mockup phone */}
            <motion.img
                src="/mockups/sistema-de-fidelidade-premios-fast-sistemas-construtivos.webp"
                alt=""
                loading="lazy"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number], delay: 0.2 }}
            />

            {/* Banner 1 - Resgate */}
            <motion.div
                className="hero__content-banner__1"
                variants={banner1Variants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ scale: 1.04 }}
            >
                <aside className="hero__content-banner__1-products">
                    <InteractiveProduct src="/products/nivel-laser.webp" alt={t("Imagem do prêmio: Nível Laser")} />
                    <InteractiveProduct src="/products/parafusadeira.webp" alt={t("Imagem do prêmio: Parafusadeira")} />
                </aside>
                <main className="hero__content-banner__1-infos">
                    <Text as="span" className="hero__content-banner__1-infos-promotion">
                        {t("Resgate agora")}
                    </Text>
                    <Text as="h2" className="hero__content-banner__1-infos-title">
                        {t("Resgatar")}
                    </Text>
                    <Text as="p" className="hero__content-banner__1-infos-description">
                        {t("Prêmio renomado ")}<strong>{t("disponível")}</strong>{t(" para resgate imediato!")}
                    </Text>
                </main>
            </motion.div>

            {/* Banner 2 - Counter */}
            <motion.div
                className="hero__content-banner__2"
                variants={banner2Variants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ scale: 1.06 }}
            >
                <AnimatedCounter inView={isInView} onBannerClick={() => 0} />
            </motion.div>

            {/* Banner 3 - Furadeira */}
            <motion.div
                className="hero__content-banner__3"
                variants={banner3Variants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ scale: 1.04 }}
            >
                <aside className="hero__content-banner__3-products">
                    <InteractiveProduct src="/products/furadeira.webp" alt={t("Imagem do prêmio: Furadeira")} />
                </aside>
                <main className="hero__content-banner__3-infos">
                    <Text as="span" className="hero__content-banner__3-infos-promotion">
                        {t("Pegue o seu")}
                    </Text>
                    <Text as="h2" className="hero__content-banner__3-infos-title">
                        {t("Resgate")}
                    </Text>
                    <Text as="p" className="hero__content-banner__3-infos-description">
                        {t("Diversos produtos ")}<strong>{t("disponíveis")}</strong>{t(" para resgate imediato!")}
                    </Text>
                </main>
            </motion.div>

            {/* Banner 4 - Pontos */}
            <motion.div
                className="hero__content-banner__4"
                variants={banner4Variants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ scale: 1.04 }}
            >
                <aside className="hero__content-banner__4-products">
                    <InteractiveProduct src="/products/placa-glasroc.webp" alt={t("Imagem do prêmio: Nível Laser")} />
                </aside>
                <main className="hero__content-banner__4-infos">
                    <Text as="span" className="hero__content-banner__4-infos-promotion">
                        {t("Ganhe até")}
                    </Text>
                    <Text as="h2" className="hero__content-banner__4-infos-title">
                        {t("2 pontos")}
                    </Text>
                    <Text as="p" className="hero__content-banner__4-infos-description">
                        {t("Por ")}<strong>R$1,00</strong>{t(" gasto em produtos específicos")}
                    </Text>
                </main>
            </motion.div>
        </main>
    </Container>
} 