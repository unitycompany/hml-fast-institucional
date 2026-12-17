"use client";
import PublicImage from "@/components/ui/PublicImage";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { motion } from "framer-motion";
import { useSectionMotionOnce } from "@/utils/motion";
import { useRef, useEffect } from "react";

const Container = styled(motion.section)`
    width: 100%;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    height: 60svh;
    /* texto centralizado na foto, que começa abaixo do cabeçalho */
    padding-top: 88px;
    position: relative;
    overflow-x: visible;
    overflow-y: clip;

    @media (max-width: 768px) {
        height: 60svh;
        padding-top: 8px;
    }

    & .bg {
        position: absolute;
        /* começa abaixo do cabeçalho fixo (72px) para os cantos arredondados aparecerem */
        top: 88px;
        bottom: 0;
        left: 0;
        width: 100%;

        @media (max-width: 768px) {
            top: 8px;
        }
        overflow: hidden;
        border-radius: var(--radius-imagem, 20px);
        z-index: -1;
        background-image: var(--hero-bg, none);
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;

        &::before {
            content: "";
            position: absolute;
            left: 0;
            bottom: 0;
            width: 100%;
            height: 320px;
            pointer-events: none;

            /* Sombra/overlay subindo */
            background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 25%, rgba(0, 0, 0, 0) 100%);

            @media (max-width: 768px) {
                height: 220px;
            }
        }

        &::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: 0;
            width: 100%;
            height: 320px;
            pointer-events: none;

            background: linear-gradient(to top, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%);

            /* Progressive blur */
            backdrop-filter: blur(82px);
            -webkit-backdrop-filter: blur(82px);
            -webkit-mask-image: linear-gradient(360deg, #000000 20%, rgba(0, 0, 0, 0) 100%);
            mask-image: linear-gradient(360deg, #000000 20%, rgba(0, 0, 0, 0) 100%);
        }

        @media (max-width: 768px) {
            background-image: var(--hero-bg-mobile, var(--hero-bg, none));
            /* iOS Safari costuma ignorar background-attachment: fixed */
            background-attachment: scroll;
        }
    }

    & .hero__header {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 8px;
        position: relative;
        z-index: 1;

        @media (max-width: 768px) {
            gap: 10px;
        }

        &-title {
            font-size: 72px;
            line-height: 100%;
            font-weight: 300;
            letter-spacing: -6px;
            color: var(--color-on-photo);
            font-family: var(--font-body);

            @media (max-width: 768px) {
                font-size: 48px;
                letter-spacing: -3px;
            }
        }

        &-subtitle {
            font-size: 18px;
            line-height: 120%;
            font-weight: 200;
            letter-spacing: -.5px;
            color: var(--color-on-photo);
            font-family: var(--font-body);
            max-width: 720px;

            @media (max-width: 768px) {
                font-size: 16px;
                max-width: 320px;
                line-height: 120%;
            }
        }
    }

    & .hero__logo {
        width: 100%;
        position: absolute;
        left: 50%;
        bottom: 0;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--color-bg);
        border-radius: 48px 48px 0 0;
        height: 48px;
        z-index: 2;

        &-div {
            border: 1px solid red;
            width: 60px;
            height: 60px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 8px;
            border-radius: 50%;
            border: 4px solid #f5f5f5;
            top: 50%;
            background-color: var(--color-bg);
            transform: translateY(-50%);

            & > img {
                width: 100%;
                height: auto;
            }
        }
    }
`

interface HeroServicePageProps {
    title?: string;
    description?: string;
    image?: string;
    imageMobile?: string;
}

export default function HeroServicePage({
    title,
    description,
    image,
    imageMobile,
}: HeroServicePageProps) {
    const { t } = useIdioma();
    const sectionMotion = useSectionMotionOnce() as any;
    const containerRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLElement>(null);
    const ctxRef = useRef<ReturnType<typeof import('gsap')['gsap']['context']> | null>(null);

    // Sobrescreve o viewport para começar imediatamente (sem offset)
    const heroMotion = {
        ...sectionMotion,
        viewport: {
            ...sectionMotion?.viewport,
            amount: 0,
            margin: "0px",
        },
    };

    useEffect(() => {
        const container = containerRef.current;
        const bg = bgRef.current;
        const header = headerRef.current;

        if (!container || !bg || !header) return;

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
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: container,
                        start: "top top",
                        end: "bottom top",
                        scrub: 0.8,
                    }
                });

                tl.to(bg, {
                    yPercent: 15,
                    ease: "none",
                }, 0);

                tl.to(header, {
                    y: -60,
                    opacity: 0,
                    scale: 0.98,
                    ease: "none",
                }, 0);
            }, container);

            ctxRef.current = ctx;
        })();

        return () => {
            if (ctxRef.current) {
                ctxRef.current.revert();
                ctxRef.current = null;
            }
        };
    }, []);

    return <Container
        ref={containerRef}
        {...heroMotion}
        aria-label={`${t("Seção principal:")} ${title}`}
        style={{
            ["--hero-bg" as any]: image ? `url(${image})` : "none",
            ["--hero-bg-mobile" as any]: imageMobile ? `url(${imageMobile})` : image ? `url(${image})` : "none",
        }}
    >
        <div ref={bgRef} className="bg" aria-hidden="true" />
        <header ref={headerRef} className="hero__header">
            <Text as="h1" className="hero__header-title">
                {title}
            </Text>
            <Text as="p" className="hero__header-subtitle">
                {description}
            </Text>
        </header>
        <div className="hero__logo" aria-hidden="true">
            <div className="hero__logo-div">
                <PublicImage src="/icon-fast-sistemas-construtivos.svg" alt="" title={t("Ícone Fast")} />
            </div>
        </div>
    </Container>
}
