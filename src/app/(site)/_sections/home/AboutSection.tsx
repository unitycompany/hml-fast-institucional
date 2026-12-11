"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { motion } from "framer-motion";
import { useSectionMotion } from "@/utils/motion";

import { A11y, Autoplay } from "swiper/modules";
import { openLightbox } from "@/components/ui/Lightbox";

const AboutSectionContainer = styled(motion.section)`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 48px;
    padding-top: 48px;

    @media (max-width: 768px) {
        gap: 24px;
        padding-top: 48px;
    }

    & .texts {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 260px;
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
            flex: 1;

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
            flex: 1;

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }

    & > .fachada {
        display: block;
        width: 100vw;
        margin-inline: calc(50% - 50vw);

        & > img {
            display: block;
            width: 100%;
            height: auto;
            cursor: zoom-in;
        }
    }
`

const Carousel = styled.div`
    width: 100%;

    .swiper {
        width: 100%;

        &-slide {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            gap: 12px;

            & .number {
                font-size: 62px;
                line-height: 100%;
                font-weight: 400;
                letter-spacing: -2px;
                font-family: var(--font-display);

                @media (max-width: 768px) {
                    font-size: 36px;
                }
            }

            & .description {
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
    }
`

export default function AboutSection() {
    const { t } = useIdioma();
    const sectionMotion = useSectionMotion();
    const fachadaAlt = t("Fachada de uma loja Fast Sistemas Construtivos com drywall, steel frame e acústica");

    return <AboutSectionContainer id="about" aria-label={t("Sobre a Fast Sistemas Construtivos")} {...sectionMotion}>
    <header className="texts">
        <Text as="h2" className="texts__title" id="about-title">
            {t("Há mais de 26 anos transformando a construção no Brasil")}
        </Text>
        <Text as="p" className="texts__description">
            {t("Do aço ao acabamento: integramos toda a cadeia produtiva em um só lugar. A segurança de uma gigante com a agilidade que a sua obra precisa.")}
        </Text>
    </header>
    <picture className="fachada">
        <source
            media="(max-width: 768px)"
            srcSet="/others/fachada-loja-fast-mobile.webp"
            width={828}
            height={1104}
        />
        <img
            src="/others/fachada-loja-fast-desktop.webp"
            width={2000}
            height={663}
            alt={fachadaAlt}
            title={t("Loja Fast Sistemas Construtivos")}
            onClick={({ currentTarget }) => openLightbox(currentTarget.currentSrc || currentTarget.src, fachadaAlt)}
        />
    </picture>
    <Carousel role="region" aria-label={t("Estatísticas da empresa")}>
        <Swiper
            spaceBetween={32}
            slidesPerView={2}
            autoplay={{
                delay: 2000,
                disableOnInteraction: false,
            }}
            modules={[Autoplay, A11y]}
            a11y={{
                enabled: true,
                prevSlideMessage: t('Estatística anterior'),
                nextSlideMessage: t('Próxima estatística'),
            }}
            breakpoints={{
                0: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 48,
                },
            }}
        >
            <SwiperSlide aria-label={t("Mais de 1,5 milhão de m² de placas distribuídos todo mês")}>
                <Text as="p" className="number" aria-hidden="true">
                    {t("+ 1.5 Mi")}
                </Text>
                <Text as="p" className="description">
                    {t("M² de placas distribuídos todo mês")}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={t("Mais de 20.000 pedidos entregues por ano")}>
                <Text as="p" className="number" aria-hidden="true">
                    + 20.000
                </Text>
                <Text as="p" className="description">
                    {t("Pedidos entregues por ano")}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={t("Mais de 45 unidades em todo o Brasil")}>
                <Text as="p" className="number" aria-hidden="true">
                    + 45 
                </Text>
                <Text as="p" className="description">
                    {t("Unidades em todo o Brasil")}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={t("Mais de 26 anos de história e liderança de mercado")}>
                <Text as="p" className="number" aria-hidden="true">
                    {t("+26 anos")}
                </Text>
                <Text as="p" className="description">
                    {t("De história e liderança de mercado")}
                </Text>
            </SwiperSlide>
        </Swiper>
    </Carousel>
  </AboutSectionContainer>
}