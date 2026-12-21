"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useIdioma } from "@/i18n/useIdioma";
import { FIDELIDADE_ES } from "../es";
import { BrowserIcon, UserCirclePlusIcon, ReceiptIcon, GiftIcon } from "@phosphor-icons/react/dist/ssr";

const steps = [
    {
        icon: BrowserIcon,
        title: "1º Faça seu cadastro e comece a ganhar agora mesmo",
        description:
            "Cadastre-se rapidinho e prepare o terreno para receber benefícios em todas as suas compras na Fast.",
        link: "https://fidelidade.fastsistemasconstrutivos.com.br/?tab=cadastro",
        side: "right" as const,
    },
    {
        icon: UserCirclePlusIcon,
        title: "2º Garanta seu material e veja seu saldo subir",
        description:
            "Faça sua compra em nossas lojas e registre a nota fiscal.",
        link: null,
        side: "left" as const,
    },
    {
        icon: ReceiptIcon,
        title: "3º Receba seus pontos na mesma hora",
        description:
            "Seus pontos são creditados instantaneamente. Você acumula pontos e já planeja seu próximo resgate.",
        link: null,
        side: "right" as const,
    },
    {
        icon: GiftIcon,
        title: "4º Resgate prêmios e turbine sua obra",
        description:
            "Troque pontos por ferramentas e outras vantagens. É a Fast fazendo sua obra render muito mais no final do dia.",
        link: null,
        side: "left" as const,
    },
];

const stepEntrance = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
            delay: 0.2 * i,
        },
    }),
};

const Container = styled.section`
    padding: 72px 0 48px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    & .process__image {
        width: 100%;
        border-radius: 48px 48px 0 0;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 520px;
        position: relative;

        @media (max-width: 768px) {
            height: 320px;
            border-radius: 24px 24px 0 0;
        }

        &::before {
            content: "";
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 100%;
            height: 400px;
            z-index: 1;
            background: linear-gradient(0deg, var(--color-bg) 0%, transparent 100%);

            @media (max-width: 768px) {
                height: 200px;
            }
        }

        & img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
        }
    }

    & .process__content {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: -40px;
        position: relative;
        z-index: 2;
        flex-direction: column;

        @media (max-width: 768px) {
            margin-top: -24px;
        }

        &-title {
            max-width: 720px;
            text-align: center;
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
    }

    /* ─── Timeline ─── */
    & .timeline {
        width: 100%;
        max-width: 860px;
        position: relative;
        margin-top: 64px;
        padding-bottom: 0;

        @media (max-width: 768px) {
            margin-top: 48px;
            padding-left: 0;
        }

        /* Vertical center line */
        &__line {
            position: absolute;
            left: 50%;
            top: 0;
            width: 2px;
            background: #E8E8E8;
            translate: -50% 0;
            /* height set by JS */

            @media (max-width: 768px) {
                left: 24px;
                translate: -50% 0;
            }
        }

        /* Animated fill */
        &__progress {
            position: absolute;
            left: 50%;
            top: 0;
            width: 2px;
            height: 0;
            background: #2F9AC6;
            translate: -50% 0;
            z-index: 1;
            /* top & max-height set by JS */

            @media (max-width: 768px) {
                left: 24px;
                translate: -50% 0;
            }
        }
    }

    @keyframes stepPulse {
        0% { box-shadow: 0 0 0 0 rgba(47, 154, 198, 0.5); }
        70% { box-shadow: 0 0 0 10px rgba(47, 154, 198, 0); }
        100% { box-shadow: 0 0 0 0 rgba(47, 154, 198, 0); }
    }

    /* ─── Single step ─── */
    & .step {
        position: relative;
        display: flex;
        align-items: flex-start;
        justify-content: flex-end;
        width: 50%;
        margin-left: 0;
        padding: 0 48px 56px 0;

        &:last-child {
            padding-bottom: 0;
        }

        @media (max-width: 768px) {
            width: 100%;
            padding: 0 0 40px 56px;
            justify-content: flex-start;

            &:last-child {
                padding-bottom: 0;
            }
        }

        /* Icon node on the line */
        &__icon {
            position: absolute;
            right: -22px;
            top: 0;
            width: 44px;
            height: 44px;
            border-radius: 50%;
            background: var(--color-bg);
            border: 2px solid #E8E8E8;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2;
            transition: border-color 0.5s ease, box-shadow 0.5s ease, background-color 0.5s ease;

            & > svg {
                width: 20px;
                height: 20px;
                color: var(--color-muted);
                transition: color 0.5s ease, transform 0.5s ease;
            }

            @media (max-width: 768px) {
                left: 24px;
                right: auto;
                translate: -50% 0;
            }
        }

        &__body {
            max-width: 340px;
            display: flex;
            flex-direction: column;
            gap: 8px;

            @media (max-width: 768px) {
                max-width: 100%;
            }
        }

        &__title {
            font-size: 18px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-dark);
            font-family: var(--font-body);

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }

        &__description {
            font-size: 15px;
            line-height: 120%;
            font-weight: 400;
            letter-spacing: -0.3px;
            color: var(--color-muted);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 14px;
            }
        }

        &__link {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            font-size: 14px;
            font-weight: 500;
            font-family: var(--font-display);
            letter-spacing: -0.3px;
            color: var(--color-link);
            text-decoration: underline;
            margin-top: 4px;
        }

        /* ── Right-side step ── */
        &--right {
            margin-left: 50%;
            justify-content: flex-start;
            padding: 0 0 56px 48px;

            &:last-child {
                padding-bottom: 0;
            }

            @media (max-width: 768px) {
                margin-left: 0;
                padding: 0 0 40px 56px;

                &:last-child {
                    padding-bottom: 0;
                }
            }

            & .step__icon {
                left: -22px;
                right: auto;

                @media (max-width: 768px) {
                    left: 24px;
                    translate: -50% 0;
                }
            }

            & .step__body {
                text-align: left;
            }
        }

        /* ── Left-side step ── */
        &--left {
            justify-content: flex-end;

            @media (max-width: 768px) {
                justify-content: flex-start;
            }

            & .step__body {
                text-align: right;

                @media (max-width: 768px) {
                    text-align: left;
                }
            }
        }

        /* Active state when progress hits */
        &--active .step__icon {
            border-color: #2F9AC6;
            background-color: #f3fbff;
            animation: stepPulse 1.2s ease-out 1;

            & > svg {
                color: #2F9AC6;
                transform: scale(1.15);
            }
        }

        &--active .step__title {
            color: var(--color-dark);
        }
    }
`;

export default function ProcessSection() {
  const { t } = useIdioma(FIDELIDADE_ES);
    const timelineRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
    const ctxRef = useRef<ReturnType<typeof gsap.context> | null>(null);

    /* GSAP ScrollTrigger – progress line fills as you scroll */
    useEffect(() => {
        const timeline = timelineRef.current;
        const progress = progressRef.current;
        const line = lineRef.current;
        if (!timeline || !progress || !line) return;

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
                /* ── Measure first & last icon centers ── */
                const icons = timeline.querySelectorAll(".step__icon");
                if (icons.length < 2) return;

                const measure = () => {
                    const timelineRect = timeline.getBoundingClientRect();
                    const firstRect = icons[0].getBoundingClientRect();
                    const lastRect = icons[icons.length - 1].getBoundingClientRect();

                    const startY = firstRect.top - timelineRect.top;
                    const endY = lastRect.top - timelineRect.top;
                    const lineHeight = endY - startY;

                    line.style.top = `${startY}px`;
                    line.style.height = `${lineHeight}px`;
                    progress.style.top = `${startY}px`;

                    return lineHeight;
                };

                const totalHeight = measure();

                /* Re-measure on resize */
                ScrollTrigger.addEventListener("refreshInit", () => { measure(); });

                /* Animate progress bar height up to measured distance */
                g.to(progress, {
                    height: totalHeight,
                    ease: "none",
                    scrollTrigger: {
                        trigger: timeline,
                        start: "top 70%",
                        end: "bottom 70%",
                        scrub: 0.6,
                    },
                });

                /* Activate / deactivate each step icon */
                stepsRef.current.filter(Boolean).forEach((step) => {
                    const icon = step!.querySelector(".step__icon");
                    ScrollTrigger.create({
                        trigger: step!,
                        start: "top 70%",
                        onEnter: () => {
                            step!.classList.add("step--active");
                            if (icon) {
                                g.fromTo(icon, { scale: 0.6 }, {
                                    scale: 1,
                                    duration: 0.6,
                                    ease: "elastic.out(1, 0.4)",
                                });
                            }
                        },
                        onLeaveBack: () => {
                            step!.classList.remove("step--active");
                            if (icon) {
                                g.to(icon, {
                                    scale: 1,
                                    duration: 0.3,
                                    ease: "power2.out",
                                });
                            }
                        },
                    });
                });
            }, timeline);
        })();

        return () => {
            cancelled = true;
            if (ctxRef.current) ctxRef.current.revert();
        };
    }, []);

    return (
        <Container ref={sectionRef}>
            <aside className="process__image">
                <img
                    src="/mockups/ecossistema-fast-sistemas-construtivos.webp"
                    alt={t("Ecossistema Fast Sistemas Construtivos")}
                    loading="lazy"
                />
            </aside>
            <main className="process__content">
                <Text as="h2" className="process__content-title fast-section-title">
                    {t("Como funciona o Fidelidade Fast")}
                </Text>
            </main>

            {/* ─── Timeline ─── */}
            <div className="timeline" ref={timelineRef}>
                <div className="timeline__line" ref={lineRef} />
                <div className="timeline__progress" ref={progressRef} />

                {steps.map((step, i) => {
                    const Icon = step.icon;
                    return (
                        <motion.div
                            key={i}
                            className={`step step--${step.side}`}
                            ref={(el) => { stepsRef.current[i] = el; }}
                            custom={i}
                            variants={stepEntrance}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                        >
                            <div className="step__icon">
                                <Icon />
                            </div>
                            <div className="step__body">
                                <Text as="h3" className="step__title">
                                    {t(step.title)}
                                </Text>
                                {step.description && (
                                    <Text as="p" className="step__description">
                                        {t(step.description)}
                                    </Text>
                                )}
                                {step.link && (
                                    <a
                                        href={step.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="step__link"
                                    >
                                        {t("Cadastre-se e Ganhe Pontos")}
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </Container>
    );
}