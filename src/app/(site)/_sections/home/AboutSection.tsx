"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { useConteudo } from "@/components/ConteudoCms";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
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
        /* textos do CMS: o bloco nunca passa da largura da seção */
        max-width: 100%;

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
            min-width: 0;
            max-width: 100%;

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
            min-width: 0;
            max-width: 100%;

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }

    & > .fachada {
        display: block;
        width: 100%;
        border-radius: var(--radius-imagem, 20px);
        overflow: hidden;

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

            /* número e texto do CMS ficam dentro do slide, mesmo mais longos */
            & .number,
            & .description {
                max-width: 100%;
            }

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
    const c = useConteudo().sobre;
    const fachadaAlt = t(c.foto.alt);

    return <AboutSectionContainer id="about" aria-label={t("Sobre a Fast Sistemas Construtivos")} {...sectionMotion}>
    <header className="texts">
        <Text as="h2" className="texts__title" id="about-title">
            {t(c.titulo)}
        </Text>
        <Text as="p" className="texts__description">
            {t(c.texto)}
        </Text>
    </header>
    <picture className="fachada">
        <source
            media="(max-width: 768px)"
            srcSet={c.foto_mobile.url}
            width={828}
            height={1104}
        />
        <img
            src={c.foto.url}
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
                /* no celular passa de 2 em 2: 4 números = 2 pontinhos (1-2 e 3-4) */
                0: {
                    slidesPerView: 2,
                    slidesPerGroup: 2,
                    spaceBetween: 16,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 48,
                },
            }}
        >
            <SwiperSlide aria-label={`${t(c.numero1)} ${t(c.texto1)}`}>
                <Text as="p" className="number" aria-hidden="true">
                    {t(c.numero1)}
                </Text>
                <Text as="p" className="description">
                    {t(c.texto1)}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={`${t(c.numero2)} ${t(c.texto2)}`}>
                <Text as="p" className="number" aria-hidden="true">
                    {t(c.numero2)}
                </Text>
                <Text as="p" className="description">
                    {t(c.texto2)}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={`${t(c.numero3)} ${t(c.texto3)}`}>
                <Text as="p" className="number" aria-hidden="true">
                    {t(c.numero3)}
                </Text>
                <Text as="p" className="description">
                    {t(c.texto3)}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={`${t(c.numero4)} ${t(c.texto4)}`}>
                <Text as="p" className="number" aria-hidden="true">
                    {t(c.numero4)}
                </Text>
                <Text as="p" className="description">
                    {t(c.texto4)}
                </Text>
            </SwiperSlide>
          <PontosSwiper />
        </Swiper>
    </Carousel>
  </AboutSectionContainer>
}