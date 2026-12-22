"use client";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { Swiper, SwiperSlide } from "swiper/react";
import PontosSwiper from "@/components/ui/PontosSwiper";
import { FreeMode, Grid } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/grid";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useRef, useCallback, memo } from "react";
import type { Swiper as SwiperClass } from "swiper";
import { motion } from "framer-motion";
import { openProductConversionPopup } from "@/components/forms/ProductConversionFormPopup";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { openWithUtm } from "@/components/utm/UtmPersist";

const Container = styled.section<{ $colorCompany?: string; $colorContrastCompany?: string }>`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    height: auto;
    padding: 48px 0;
    flex-direction: column;
    gap: 48px;

    @media (max-width: 768px) {
        gap: 24px;
        padding: 24px 0;
    }

    & .product__header {
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;

        @media (max-width: 768px) {
            flex-direction: column;
            gap: 24px;
        }

        &-title {
            max-width: 600px;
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
    }

    & .product__container {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: row;
        height: 520px;
        position: relative;
        gap: 6px;

        @media (max-width: 768px) {
            flex-direction: column;
            height: auto;
        }

        &::before {
            content: '';
            width: 120px;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            height: 100%;
            position: absolute;
            z-index: 5;
            pointer-events: none;
            background: linear-gradient(to right, transparent 0%, var(--color-bg) 80%);
            border-radius: 0 var(--radius-card) var(--radius-card) 0;

            @media (max-width: 768px) {
                display: none;
            }
        }

        &-fixed {
            border: 4px solid #f5f5f5;
            flex: 1;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            padding: 24px 48px;
            border-radius: var(--radius-card);
            min-width: 0;
            gap: 24px;

            @media (max-width: 768px) {
                width: 100%;
                padding: 16px 24px;
            }

            &-image {
                width: min(100%, 260px);
                object-fit: contain;
                object-position: center;

                @media (max-width: 768px) {
                    width: 100%;
                    height: 180px;
                }
            }

            &-badge {
                padding: 4px 10px;
                border-radius: 99px;
                background-color: ${({ $colorCompany }) => $colorCompany || '#f5f5f5'};
                color: ${({ $colorContrastCompany }) => $colorContrastCompany || '#ffffff'};

                @media (max-width: 768px) {
                    padding: 4px 10px;
                }

                &-text {
                    font-size: 14px;
                    line-height: 100%;
                    font-weight: 500;
                    line-height: 1;
                    letter-spacing: -0.8px;
                    font-family: var(--font-body);

                    @media (max-width: 768px) {
                        font-size: 12px;
                    }
                }
            }

            &-texts {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 16px;

                &-title {
                    font-size: 32px;
                    line-height: 100%;
                    font-weight: 500;
                    letter-spacing: -1px;
                    color: var(--color-dark);
                    font-family: var(--font-display);

                    @media (max-width: 768px) {
                        font-size: 24px;
                    }
                }

                &-description {
                    font-size: 18px;
                    line-height: 120%;
                    font-weight: 400;
                    letter-spacing: -0.5px;
                    color: var(--color-muted);
                    font-family: var(--font-display);
                    text-align: center;

                    @media (max-width: 768px) {
                        font-size: 14px;
                    }
                }
            }
        }

        &-carousel {
            flex: 2;
            min-width: 0;
            overflow: hidden;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: var(--radius-card);

            @media (max-width: 768px) {
                width: 100%;
                height: auto;
                border-radius: 0;
            }

            & .swiper {
                width: 100%;
                height: 100%;

                @media (max-width: 768px) {
                    height: auto;
                }
            }

            & .swiper-slide {
                height: calc((100% - 16px) / 2) !important;
            }

            & .carousel-card {
                width: 100%;
                height: 100%;
                border-radius: var(--radius-card);
                background-color: #f5f5f5;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-direction: row;
                overflow: hidden;
                padding: 26px 32px;
                gap: 24px;
                cursor: pointer;
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), 
                            box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1),
                            background-color 0.3s ease;

                &:hover {
                    background-color: #f9f9f9;
                }

                @media (max-width: 768px) {
                    flex-direction: column;
                    padding: 18px 24px;

                    &:hover {
                        transform: none;
                        box-shadow: none;
                    }

                    &:active {
                        transform: scale(0.98);
                    }
                }

                &-image {
                    width: 200px;
                    height: 100%;
                    object-fit: contain;
                    object-position: center;
                    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);

                    .carousel-card:hover & {
                        transform: scale(1.05);
                    }

                    @media (max-width: 768px) {
                        width: 100%;
                        height: 160px;

                        .carousel-card:hover & {
                            transform: none;
                        }
                    }
                }

                &-container {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: center;
                    gap: 16px;
                    min-width: 0;
                    width: 100%;

                    @media (max-width: 768px) {
                        gap: 12px;
                    }

                    &-badge {
                        padding: 2px 8px;
                        border-radius: 99px;
                        background-color: ${({ $colorCompany }) => $colorCompany || '#d1d1d1'};
                        transition: transform 0.3s ease;

                        .carousel-card:hover & {
                            transform: translateX(4px);
                        }

                        &-text {
                            font-size: 14px;
                            font-weight: 500;
                            line-height: 1;
                            letter-spacing: -0.8px;
                            font-family: var(--font-body);
                            color: ${({ $colorContrastCompany }) => $colorContrastCompany || '#ffffff'};

                            @media (max-width: 768px) {
                                font-size: 12px;
                            }
                        }
                    }

                    &-title {
                        font-size: 26px;
                        line-height: 100%;
                        font-weight: 500;
                        letter-spacing: -1px;
                        color: var(--color-dark);
                        font-family: var(--font-display);
                        transition: color 0.3s ease;

                        .carousel-card:hover & {
                            color: var(--color-link, var(--color-dark));
                        }

                        @media (max-width: 768px) {
                            font-size: 18px;
                        }
                    }

                    &-description {
                        font-size: 16px;
                        line-height: 110%;
                        font-weight: 400;
                        letter-spacing: -0.5px;
                        color: var(--color-muted);
                        font-family: var(--font-display);

                        @media (max-width: 768px) {
                            font-size: 14px;
                            display: none;
                        }
                    }
                }
            }
        }

        & .controls {
            width: 60%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: absolute;
            top: 50%;
            right: 0;
            transform: translateY(-50%);
            z-index: 10;

            @media (max-width: 768px) {
                display: flex;
                top: calc(50% + 42px);
                width: 100%;
            }

            &__prev {
                left: -48px;
                @media (max-width: 768px) {
                    left: -16px;
                }
            }

            &__next {
                right: -24px;
                @media (max-width: 768px) {
                    right: -16px;
                }
            }

            &__prev, &__next {
            background-color: var(--color-bg);
            border-radius:99px;
            border: 4px solid #F9F9F9;
            width: 48px;
            height: 48px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            position: relative;
            transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
            
                & > svg {
                    width: 24px;
                    height: 24px;
                    transition: transform 0.2s ease;
                }
            }
        }
    }
`

interface CarouselItem {
    id: number;
    productId: string;
    imageProduct?: string;
    nameProduct?: string;
    textBadge?: string;
    descriptionProduct?: string;
    /** URL do e-commerce. Se preenchido, redireciona; senão, abre o formulário. */
    ecommerceUrl?: string;
}

interface ProductDetailsSectionProps {
    title: string;
    imageProductFixed?: string;
    badgeProductFixed?: string;
    titleProductFixed?: string;
    descriptionProductFixed?: string;
    /** URL do e-commerce para o produto principal. Se preenchido, redireciona; senão, abre o formulário. */
    ecommerceUrlFixed?: string;
    colorCompany?: string;
    colorContrastCompany?: string;
    carouselItems?: CarouselItem[];
}

export default function ProductDetailsSection({
    title,
    imageProductFixed,
    badgeProductFixed,
    titleProductFixed,
    descriptionProductFixed,
    ecommerceUrlFixed,
    colorCompany,
    colorContrastCompany,
    carouselItems = [],
}: ProductDetailsSectionProps) {
    const { t } = useIdioma();
    const swiperRef = useRef<SwiperClass | null>(null);

    const handleCardClick = (item: CarouselItem) => {
        if (item.ecommerceUrl) {
            openWithUtm(item.ecommerceUrl, '_blank');
            return;
        }
        openProductConversionPopup({
            productId: item.productId,
            productName: item.nameProduct || "",
            productDescription: item.descriptionProduct || "",
            productImage: item.imageProduct,
        });
    };

    const handleFixedProductClick = () => {
        if (ecommerceUrlFixed) {
            openWithUtm(ecommerceUrlFixed, '_blank');
            return;
        }
        openProductConversionPopup({
            productId: 'produto-principal',
            productName: titleProductFixed || "",
            productDescription: descriptionProductFixed || "",
            productImage: imageProductFixed,
        });
    };

    return <Container $colorCompany={colorCompany} $colorContrastCompany={colorContrastCompany}>
        <motion.div 
            className="product__header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
            <Text as="h2" className="product__header-title fast-section-title">
                {title}
            </Text>
            <Button variant="contact" className="product__header-button" onClick={() => openContactConversionPopup({ buttonId: "produto_detalhes_contato", section: "detalhes-produto", label: "Entrar em contato" })}>
                {t("Entrar em contato")}
            </Button>
        </motion.div>
        <div className="product__container">
            <motion.div 
                className="product__container-fixed"
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                aria-label={`${t("Ver detalhes de")} ${titleProductFixed}`}
                onClick={handleFixedProductClick}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleFixedProductClick();
                    }
                }}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
            >
                <img src={imageProductFixed} loading="lazy" decoding="async" alt={titleProductFixed} className="product__container-fixed-image"/>
                <div className="product__container-fixed-badge">
                    <Text as="span" className="product__container-fixed-badge-text">
                        {badgeProductFixed}
                    </Text>
                </div>
                <aside className="product__container-fixed-texts">
                    <Text as="h3" className="product__container-fixed-texts-title">
                        {titleProductFixed}
                    </Text>
                    <Text as="p" className="product__container-fixed-texts-description">
                        {descriptionProductFixed}
                    </Text>
                </aside>
            </motion.div>
            <motion.div 
                className="controls" 
                aria-label={t("Controles do carrossel")}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
            >
                <motion.div
                    className="controls__prev seta-carrossel"
                    role="button"
                    tabIndex={0}
                    aria-label={t("Opção anterior")}
                    onClick={() => swiperRef.current?.slidePrev()}
                    onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") swiperRef.current?.slidePrev();
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <CaretLeftIcon aria-hidden="true" />
                </motion.div>
                <motion.div
                    className="controls__next seta-carrossel"
                    role="button"
                    tabIndex={0}
                    aria-label={t("Próxima opção")}
                    onClick={() => swiperRef.current?.slideNext()}
                    onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") swiperRef.current?.slideNext();
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <CaretRightIcon aria-hidden="true" />
                </motion.div>
            </motion.div>
            <motion.aside 
                className="product__container-carousel"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            >
                <Swiper
                    modules={[FreeMode, Grid]}
                    freeMode={{
                        enabled: true,
                        sticky: false,
                        momentumRatio: 0.5,
                        momentumVelocityRatio: 0.5,
                    }}
                    grid={{
                        rows: 1,
                        fill: "row",
                    }}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    a11y={{
                        enabled: true,
                        prevSlideMessage: t('Opção anterior'),
                        nextSlideMessage: t('Próxima opção'),
                        containerRoleDescriptionMessage: t('Carrossel de opções do ecossistema'),
                    }}
                    spaceBetween={6}
                    slidesPerView={1}
                    breakpoints={{
                        769: {
                            slidesPerView: 1.5,
                            spaceBetween: 6,
                            grid: {
                                rows: 2,
                                fill: "row",
                            },
                        },
                        1024: {
                            slidesPerView: 1.5,
                            spaceBetween: 6,
                            grid: {
                                rows: 2,
                                fill: "row",
                            },
                        },
                    }}
                >
                    {carouselItems.map((item, index) => (
                        <SwiperSlide key={item.id}>
                            <motion.div 
                                className="carousel-card"
                                onClick={() => handleCardClick(item)}
                                role="button"
                                tabIndex={0}
                                aria-label={`${t("Ver detalhes de")} ${item.nameProduct && t(item.nameProduct)}`}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        handleCardClick(item);
                                    }
                                }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ 
                                    duration: 0.4, 
                                    ease: [0.4, 0, 0.2, 1], 
                                    delay: index * 0.05 
                                }}
                            >
                                <img src={item.imageProduct} alt={item.nameProduct && t(item.nameProduct)} loading="lazy" decoding="async" className="carousel-card-image" />
                                <aside className="carousel-card-container">
                                    <div className="carousel-card-container-badge">
                                        <Text as="span" className="carousel-card-container-badge-text">{item.textBadge}</Text>
                                    </div>
                                    <Text as="h3" className="carousel-card-container-title">{item.nameProduct && t(item.nameProduct)}</Text>
                                    <Text as="p" className="carousel-card-container-description">{item.descriptionProduct}</Text>
                                </aside>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                  <PontosSwiper />
                </Swiper>
            </motion.aside>
        </div>
    </Container>
}