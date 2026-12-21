"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { motion } from "framer-motion";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import CardCases from "./_components/CardCases";
import { useSectionMotionOnce } from "@/utils/motion";
import { memo, useRef, useEffect, useId, useState, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const Container = styled(motion.section)`
    width: 100%;
    padding: 24px 0 48px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 48px;

    @media (max-width: 768px) {
        padding: 24px 0;
        gap: 32px;
    }

    & .cases__header {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-direction: row;
        gap: 48px;

        @media (max-width: 768px) {
            flex-direction: column;
            align-items: flex-start;
            gap: 18px;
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
    }

    & .cases__carousel {
        width: 100%;
        align-self: stretch;
        min-width: 0;
    }

    & .cases__swiper {
        width: 100%;
        max-width: 100%;
        min-width: 0;

        & .swiper-wrapper {
            align-items: stretch;
        }

        & .swiper-slide {
            height: auto;
        }
    }
`

interface CasesServicePageProps {
    title?: string;
    description?: string;
    gallery?: boolean;
    items?: Array<{
        image: string;
        type: string;
        href?: string;
        onCtaClick?: () => void;
    }>;
}

// Memoizar o card para evitar re-renders desnecessários
const MemoizedCardCases = memo(CardCases);

function CasesServicePage({
    title,
    description,
    gallery = false,
    items = []
}: CasesServicePageProps) {
    const { t } = useIdioma();
    const sectionMotion = useSectionMotionOnce() as any;
    const enableMotion = Boolean(sectionMotion?.initial);
    const swiperRef = useRef<SwiperClass | null>(null);
    const instanceId = useId();
    const [lightboxIndex, setLightboxIndex] = useState(-1);
    const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

    useEffect(() => {
        if (gallery) setPortalRoot(document.body);
    }, [gallery]);

    const lightboxSlides = useMemo(() => {
        if (!gallery) return [];
        return items
            .filter((item) => item.image)
            .map((item) => ({ src: item.image, alt: item.type || t("Case") }));
    }, [gallery, items, t]);

    const openGallery = useCallback((index: number) => {
        setLightboxIndex(index);
    }, []);

    // Cleanup do Swiper na desmontagem para evitar erro de removeChild
    useEffect(() => {
        return () => {
            if (swiperRef.current) {
                try {
                    swiperRef.current.destroy(true, true);
                } catch {
                    // Ignora erros de cleanup
                }
                swiperRef.current = null;
            }
        };
    }, []);

    return <Container {...sectionMotion} aria-labelledby="cases-section-title">  
        <motion.header
            className="cases__header"
            {...(enableMotion
                ? {
                    initial: { opacity: 0, y: 14 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { amount: 0.25, once: true },
                    transition: { duration: 0.7 },
                }
                : {})}
        >
            <Text as="h2" className="cases__header-title fast-section-title" id="cases-section-title">
                {/* {title} */}{` ${t("O Futuro em Construção")}`}
            </Text>
            <Text as="p" className="cases__header-description fast-lead">
                {/* {description} */}{` ${t("Obras de parceiros Fast que fazem o novo chegar mais rápido em todo o Brasil.")}`}
            </Text>
        </motion.header>
        <motion.section
            className="cases__carousel"
            aria-label={t("Carrossel de cases de sucesso")}
            {...(enableMotion
                ? {
                    initial: { opacity: 0, y: 14 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { amount: 0.2, once: true },
                    transition: { duration: 0.75, delay: 0.05 },
                }
                : {})}
        >
            <Swiper
                key={instanceId}
                className="cases__swiper"
                modules={[Autoplay]}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                grabCursor
                autoplay={{
                    delay: 2600,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                speed={800}
                loop={items.length > 5}
                rewind={items.length <= 5}
                spaceBetween={8}
                slidesPerView={2}
                breakpoints={{
                    520: { slidesPerView: 2, spaceBetween: 8 },
                    768: { slidesPerView: 3, spaceBetween: 8 },
                    1024: { slidesPerView: 4, spaceBetween: 8 },
                    1280: { slidesPerView: 5, spaceBetween: 8 }
                }}
            >
                {items.map((item, index) => (
                    <SwiperSlide 
                        key={`${instanceId}-slide-${index}`} 
                        role="group" 
                        aria-label={`${t("Slide")} ${index + 1} de ${items.length}: ${item.type}`}
                    >
                        <MemoizedCardCases
                            image={item.image}
                            type={item.type}
                            href={gallery ? undefined : item.href}
                            onCtaClick={gallery ? () => openGallery(index) : item.onCtaClick}
                        />
                    </SwiperSlide>
                ))}
              <PontosSwiper />
            </Swiper>
        </motion.section>

        {gallery && portalRoot && createPortal(
            <Lightbox
                open={lightboxIndex >= 0}
                close={() => setLightboxIndex(-1)}
                index={lightboxIndex}
                slides={lightboxSlides}
                styles={{
                    container: { backgroundColor: "rgba(0, 0, 0, .92)" },
                }}
                controller={{ closeOnBackdropClick: true }}
            />,
            portalRoot
        )}
    </Container>
}

export default memo(CasesServicePage);