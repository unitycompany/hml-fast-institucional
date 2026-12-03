"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import ExportedImage from "next-image-export-optimizer";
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

    /* Fachada: foto horizontal no PC, vertical no celular */
    & > img.fachada {
        width: 100%;
        height: auto;
        object-fit: cover;
        border-radius: 12px;
    }

    /* PC: foto inteira de ponta a ponta, sem margem branca dos lados */
    & > img.fachada--pc {
        aspect-ratio: 2000 / 663;
        width: 100vw;
        max-width: none;
        margin-left: calc(50% - 50vw);
        margin-right: calc(50% - 50vw);
        border-radius: 0;
        @media (max-width: 768px) { display: none; }
    }

    & > img.fachada--celular {
        display: none;
        aspect-ratio: 1086 / 1448;

        /* Celular: foto de ponta a ponta, sem margem branca dos lados */
        @media (max-width: 768px) {
            display: block;
            width: 100vw;
            max-width: none;
            margin-left: calc(50% - 50vw);
            margin-right: calc(50% - 50vw);
            border-radius: 0;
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

    return <AboutSectionContainer id="about" aria-label={t("Sobre a Fast Sistemas Construtivos")} {...sectionMotion}>
    <header className="texts">
        <Text as="h2" className="texts__title" id="about-title">
            {t("Há mais de 20 anos transformando a construção no Brasil")}
        </Text>
        <Text as="p" className="texts__description">
            {t("Do aço ao acabamento: integramos toda a cadeia produtiva em um só lugar. A segurança de uma gigante com a agilidade que a sua obra precisa.")}
        </Text>
    </header>
    {/* Fachada de uma loja Fast (horizontal no PC, vertical no celular); clique amplia */}
    <ExportedImage
        className="fachada fachada--pc"
        src="/others/fachada-loja-fast-desktop.webp"
        width={2000}
        height={663}
        loading="lazy"
        alt={t("Fachada de uma loja Fast Sistemas Construtivos com drywall, steel frame e acústica")}
        title={t("Loja Fast Sistemas Construtivos")}
        onClick={() => openLightbox('/others/fachada-loja-fast-desktop.webp', t('Fachada de uma loja Fast Sistemas Construtivos com drywall, steel frame e acústica'))}
        style={{ cursor: "zoom-in" }}
    />
    <ExportedImage
        className="fachada fachada--celular"
        src="/others/fachada-loja-fast-mobile.webp"
        width={828}
        height={1104}
        loading="lazy"
        alt={t("Fachada de uma loja Fast Sistemas Construtivos com drywall, steel frame e acústica")}
        title={t("Loja Fast Sistemas Construtivos")}
        onClick={() => openLightbox('/others/fachada-loja-fast-mobile.webp', t('Fachada de uma loja Fast Sistemas Construtivos com drywall, steel frame e acústica'))}
        style={{ cursor: "zoom-in" }}
    />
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
            <SwiperSlide aria-label={t("Taxa de recorrência: 31%")}>
                <Text as="p" className="number" aria-hidden="true">
                    {t("+ 1.5 Mi")}
                </Text>
                <Text as="p" className="description">
                    {t("M² de placas distribuídos todo mês")}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={t("Anos de experiência: mais de 25")}>
                <Text as="p" className="number" aria-hidden="true">
                    + 20.000
                </Text>
                <Text as="p" className="description">
                    {t("Pedidos entregues por ano")}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={t("Clientes atendidos: mais de 1 milhão")}>
                <Text as="p" className="number" aria-hidden="true">
                    + 45 
                </Text>
                <Text as="p" className="description">
                    {t("Unidades em todo o Brasil")}
                </Text>
            </SwiperSlide>
            <SwiperSlide aria-label={t("Taxa de satisfação: 96%")}>
                <Text as="p" className="number" aria-hidden="true">
                    {t("+ 20 anos")}
                </Text>
                <Text as="p" className="description">
                    {t("De história e liderança de mercado")}
                </Text>
            </SwiperSlide>
        </Swiper>
    </Carousel>
  </AboutSectionContainer>
}