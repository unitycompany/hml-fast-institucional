"use client";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
import CardAdvantage from "./_components/CardAdvantage";
import { motion } from "framer-motion";
import { useSectionMotionOnce } from "@/utils/motion";
import { useRef, useEffect } from "react";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";

const Container = styled(motion.section)`
    width: 100%;
    padding: 48px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 48px;

    @media (max-width: 768px) {
        padding: 24px 0;
        gap: 32px;
    }

    & .advantage__header {
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 24px;

        @media (max-width: 768px) {
            flex-direction: column;
            align-items: flex-start;
        }

        &-title {
            flex: 1;
            max-width: 800px;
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

    & .advantage__image {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        border-radius: var(--radius-imagem);

        & img {
            width: 100%;
            height: 520px;
            object-fit: cover;
            object-position: bottom;

            @media (max-width: 768px) {
                height: 340px;
            }
        }

        & .advantage__image-after {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            clip-path: inset(0 100% 0 0);

            & img {
                border-radius: 0;
            }
        }
    }

    & .advantage__content {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 48px;

        @media (max-width: 768px) {
            gap: 24px;
        }
    }

    & .advantage__content--desktop {
        @media (max-width: 768px) {
            display: none;
        }
    }

    & .advantage__content--mobile {
        display: none;
        width: 100%;
        align-self: stretch;
        min-width: 0;

        @media (max-width: 768px) {
            display: block;
        }
    }

    & .advantage__swiper {
        width: 100% !important;
        max-width: 100%;
        height: auto !important;
        min-width: 0;

        @media (max-width: 768px) {
            padding-inline: 2px;
        }

        & .swiper-wrapper {
            height: auto !important;
            align-items: stretch;
        }

        & .swiper-slide {
            height: auto !important;
        }
    }
`

interface AdvantagesServicePageProps {
    title: string;
    /** Imagem principal (ou imagem "antes" quando usar imageAfter) */
    image: string;
    /** Imagem "depois" para efeito de comparação com scroll */
    imageAfter?: string;
    cards?: Array<{
        icon: React.ElementType;
        title: string;
        description: string;
    }>;
}

export default function AdvantagesServicePage({
    title,
    image,
    imageAfter,
    cards = []
}: AdvantagesServicePageProps) {
    const { t } = useIdioma();
    const sectionMotion = useSectionMotionOnce() as any;
    const enableMotion = Boolean(sectionMotion?.initial);

    const sectionRef = useRef<HTMLElement>(null);
    const imageContainerRef = useRef<HTMLDivElement>(null);
    const imageAfterRef = useRef<HTMLDivElement>(null);
    const ctxRef = useRef<ReturnType<typeof import('gsap')['gsap']['context']> | null>(null);

    // Efeito para imagem antes/depois
    useEffect(() => {
        const section = sectionRef.current;
        const container = imageContainerRef.current;
        const afterEl = imageAfterRef.current;

        if (!section || !container || !afterEl || !imageAfter) return;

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

            const isMobile = window.matchMedia("(max-width: 768px)").matches;

            ctx = gsap.context(() => {
                if (isMobile) {
                    gsap.to(afterEl, {
                        clipPath: "inset(0 0% 0 0)",
                        ease: "none",
                        scrollTrigger: {
                            trigger: container,
                            start: "top 75%",
                            end: "center center",
                            scrub: 0,
                        }
                    });
                } else {
                    gsap.to(afterEl, {
                        clipPath: "inset(0 0% 0 0)",
                        ease: "none",
                        force3D: true,
                        scrollTrigger: {
                            trigger: container,
                            start: "top 80%",
                            end: "center center",
                            scrub: 0,
                        }
                    });
                }
            }, section);

            ctxRef.current = ctx;
        })();

        return () => {
            if (ctxRef.current) {
                ctxRef.current.revert();
                ctxRef.current = null;
            }
        };
    }, [imageAfter]);

    return <Container ref={sectionRef} {...sectionMotion} aria-labelledby="advantages-section-title">
        <header className="advantage__header">
            <Text as="h2" className="advantage__header-title fast-section-title" id="advantages-section-title">
                {/* Cada página define o próprio título (antes estava fixo para todas) */}
                {title || t("Parece mágica, mas é tecnologia")}
            </Text>
            <Button variant="contact" aria-label={t("Entrar em contato com a Fast")} onClick={() => openContactConversionPopup({ buttonId: "servico_vantagens_contato", section: "vantagens-servico", label: "Entrar em contato" })}>
                {t("Entrar em contato")}
            </Button>
        </header>
        <motion.figure
            ref={imageContainerRef}
            className="advantage__image"
            aria-label={t("Comparação antes e depois")}
            {...(enableMotion
                ? {
                    initial: { opacity: 0, y: 14 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { amount: 0.25, once: true },
                    transition: { duration: 0.7 },
                }
                : {})}
        >
            <img 
                src={image} 
                alt={t("Ambiente antes da aplicação do serviço")} 
                title={t("Antes")}
                loading="lazy" 
                decoding="async"
            />
            {imageAfter && (
                <div ref={imageAfterRef} className="advantage__image-after" aria-hidden="true">
                    <img 
                        src={imageAfter} 
                        alt={t("Ambiente depois da aplicação do serviço")} 
                        title={t("Depois")}
                        loading="lazy" 
                        decoding="async"
                    />
                </div>
            )}
        </motion.figure>
        <motion.section
            className="advantage__content advantage__content--desktop"
            aria-label={t("Lista de vantagens")}
            {...(enableMotion
                ? {
                    initial: "hidden",
                    whileInView: "show",
                    viewport: { amount: 0.2, once: true },
                    variants: {
                        hidden: {},
                        show: {
                            transition: {
                                staggerChildren: 0.08,
                                delayChildren: 0.1,
                            },
                        },
                    },
                }
                : {})}
        >
            {cards.map((card, index) => (
                <motion.article
                    key={index}
                    {...(enableMotion
                        ? {
                            variants: {
                                hidden: { opacity: 0, y: 14 },
                                show: { opacity: 1, y: 0 },
                            },
                            transition: { duration: 0.6 },
                        }
                        : {})}
                >
                    <CardAdvantage
                        icon={card.icon}
                        title={card.title}
                        description={card.description}
                    />
                </motion.article>
            ))}
        </motion.section>

        <div className="advantage__content--mobile" aria-label={t("Vantagens do serviço")}>
            <Swiper
                className="advantage__swiper"
                modules={[Autoplay, FreeMode]}
                slidesPerView={1}
                spaceBetween={48}
                autoHeight
                freeMode={{ enabled: true, sticky: false }}
                autoplay={{ delay: 2600, disableOnInteraction: false, pauseOnMouseEnter: false }}
                rewind
                a11y={{
                    enabled: true,
                    prevSlideMessage: t('Vantagem anterior'),
                    nextSlideMessage: t('Próxima vantagem'),
                }}
            >
                {cards.map((card, index) => (
                    <SwiperSlide key={index} role="group" aria-label={`${t("Vantagem")} ${index + 1}: ${card.title}`}>
                        <CardAdvantage
                            icon={card.icon}
                            title={card.title}
                            description={card.description}
                        />
                    </SwiperSlide>
                ))}
              <PontosSwiper />
            </Swiper>
        </div>
    </Container>;
}