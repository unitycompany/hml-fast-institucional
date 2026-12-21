"use client";
import Icon from "@/components/icons/Icon";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { motion } from "framer-motion";
import { useSectionMotionOnce } from "@/utils/motion";
import React, { memo } from "react";
import { openLightbox } from "@/components/ui/Lightbox";

const Container = styled(motion.section)<{ $colorCompany?: string }>`
    width: 100%;
    padding: 48px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 96px;
    flex-direction: row;

    @keyframes rotateGlow {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }

    @media (max-width: 768px) {
        flex-direction: column;
        padding: 24px 0;
        gap: 24px;
    }

    & .benefits__galery {
        flex: 1;
        position: relative;
        height: 520px;

        @media (max-width: 768px) {
            flex: none;
            width: 100%;
            height: auto;
            aspect-ratio: 1;
        }

        &-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: repeat(2, minmax(0, 1fr));
            height: 100%;
            width: 100%;
            gap: 4px;

            @media (max-width: 768px) {
                gap: 6px;
            }

            &-item {
                width: 100%;
                height: 100%;
                border-radius: var(--radius-imagem);
                overflow: hidden;

                & img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                }
            }
        }

        &-float {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background-color: var(--color-bg);
            border: 6px solid #f5f5f5;
            padding: 12px;
            box-shadow: 0 0 40px rgba(0, 0, 0, 0.4);
            
            & img {
                width: 140px;
                height: auto;

                @media (max-width: 768px) {
                    width: 100px;
                }
            }
        }
    }

    & .benefits__content {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 48px;
        height: 100%;        

        @media (max-width: 768px) {
            gap: 32px;
        }

        &-title {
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

        &-cards {
            width: 100%;
            display: flex;
            align-items: flex-start;
            justify-content: flex-start;
            gap: 32px;
            flex-direction: column;

            &-item {
                display: flex;
                align-items: flex-start;
                justify-content: flex-start;
                gap: 16px;

                &-icon {
                    width: 62px;
                    height: 62px;
                    min-width: 62px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    position: relative;
                    background: var(--color-bg);

                    @media (max-width: 768px) {
                        width: 48px;
                        height: 48px;
                        min-width: 48px;
                    }

                    &::before {
                        content: '';
                        position: absolute;
                        inset: -4px;
                        border-radius: 50%;
                        background: conic-gradient(
                            from 0deg,
                            transparent 0deg,
                            transparent 60deg,
                            ${({ $colorCompany }) => $colorCompany || '#f5f5f5'} 120deg,
                            rgba(255, 255, 255, 0.9) 180deg,
                            ${({ $colorCompany }) => $colorCompany || '#f5f5f5'} 240deg,
                            transparent 300deg,
                            transparent 360deg
                        );
                        animation: rotateGlow 4s linear infinite;
                        z-index: -1;
                    }

                    &::after {
                        content: '';
                        position: absolute;
                        inset: 0;
                        border-radius: 50%;
                        background: var(--color-bg);
                        z-index: -1;
                    }

                    & svg {
                        width: 32px;
                        height: 32px;

                        @media (max-width: 768px) {
                            width: 24px;
                            height: 24px;
                        }
                    }
                }

                &-texts {
                    display: flex;
                    align-items: flex-start;
                    justify-content: center;
                    flex-direction: column;
                    gap: 8px;
                    max-width: 80%;

                    &-title {
                        font-size: 24px;
                        line-height: 100%;
                        font-weight: 500;
                        letter-spacing: -0.5px;
                        color: var(--color-dark);
                        font-family: var(--font-display);

                        @media (max-width: 768px) {
                            font-size: 20px;
                        }
                    }

                    &-description {
                        font-size: 16px;
                        line-height: 110%;
                        font-weight: 400;
                        color: var(--color-muted);
                        font-family: var(--font-display);

                        @media (max-width: 768px) {
                            font-size: 14px;
                        }
                    }
                }
            }
        }
    }
`

interface GaleryItem {
    id: number;
    image: string;
    alt?: string;
}

interface BenefitItem {
    id: number;
    icon: React.ElementType;
    title: string;
    description: string;
}

interface BenefitsDetailsSectionProps {
    galeryItems?: GaleryItem[];
    imageProductFixed?: string;
    title?: string;
    benefits?: BenefitItem[];
    colorCompany?: string;
}

export default function BenefitsDetailsSection({
    galeryItems = [],
    imageProductFixed,
    title,
    benefits = [],
    colorCompany
}: BenefitsDetailsSectionProps) {
    const { t } = useIdioma();
    const sectionMotion = useSectionMotionOnce() as any;
    const enableMotion = Boolean(sectionMotion?.initial);

    return <Container $colorCompany={colorCompany} {...sectionMotion}>
        <motion.aside 
            className="benefits__galery"
            {...(enableMotion
                ? {
                    initial: { opacity: 0, scale: 0.95 },
                    whileInView: { opacity: 1, scale: 1 },
                    viewport: { amount: 0.2, once: true },
                    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                }
                : {})}
        >
            <motion.div 
                className="benefits__galery-grid"
                {...(enableMotion
                    ? {
                        initial: "hidden",
                        whileInView: "show",
                        viewport: { amount: 0.2, once: true },
                        variants: {
                            hidden: {},
                            show: {
                                transition: {
                                    staggerChildren: 0.12,
                                    delayChildren: 0.1,
                                },
                            },
                        },
                    }
                    : {})}
            >
                {galeryItems.map((item, index) => (
                    <motion.div 
                        key={item.id} 
                        className="benefits__galery-grid-item"
                        {...(enableMotion
                            ? {
                                variants: {
                                    hidden: { opacity: 0, scale: 0.9, y: 20 },
                                    show: { opacity: 1, scale: 1, y: 0 },
                                },
                                transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                            }
                            : {})}
                    >
                        <img src={item.image} alt={item.alt || ""} loading="lazy" decoding="async" onClick={() => openLightbox(item.image, item.alt)} style={{ cursor: "zoom-in" }} />
                    </motion.div>
                ))}
            </motion.div>
            <div className="benefits__galery-float">
                <motion.img 
                    src={imageProductFixed} 
                    loading="lazy"
                    decoding="async"
                    {...(enableMotion
                        ? {
                            initial: { opacity: 0, scale: 0.8, rotate: -10 },
                            whileInView: { opacity: 1, scale: 1, rotate: 0 },
                            viewport: { amount: 0.3, once: true },
                            transition: { duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] },
                        }
                        : {})}
                />
            </div>
        </motion.aside>
        <motion.main 
            className="benefits__content"
            {...(enableMotion
                ? {
                    initial: { opacity: 0, x: 30 },
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { amount: 0.2, once: true },
                    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                }
                : {})}
        >
            <motion.div
                {...(enableMotion
                    ? {
                        initial: { opacity: 0, y: 20 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { amount: 0.3, once: true },
                        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                    }
                    : {})}
            >
                <Text as="h2" className="benefits__content-title fast-section-title">
                    {t("Tecnologia Aliada a Performance")}
                </Text>
            </motion.div>
            <motion.aside 
                className="benefits__content-cards"
                {...(enableMotion
                    ? {
                        initial: "hidden",
                        whileInView: "show",
                        viewport: { amount: 0.15, once: true },
                        variants: {
                            hidden: {},
                            show: {
                                transition: {
                                    staggerChildren: 0.1,
                                    delayChildren: 0.15,
                                },
                            },
                        },
                    }
                    : {})}
            >
                {benefits.map((benefit) => {
                    return (
                        <motion.div 
                            key={benefit.id} 
                            className="benefits__content-cards-item"
                            {...(enableMotion
                                ? {
                                    variants: {
                                        hidden: { opacity: 0, x: 20, y: 10 },
                                        show: { opacity: 1, x: 0, y: 0 },
                                    },
                                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                                }
                                : {})}
                        >
                            <motion.div 
                                className="benefits__content-cards-item-icon"
                                {...(enableMotion
                                    ? {
                                        variants: {
                                            hidden: { scale: 0.6, opacity: 0 },
                                            show: { scale: 1, opacity: 1 },
                                        },
                                        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                                    }
                                    : {})}
                            >
                                <Icon 
                                    svg={benefit.icon}
                                    weight="light"
                                    aria-hidden="true"
                                />
                            </motion.div>
                            <div className="benefits__content-cards-item-texts">
                                <Text as="h3" className="benefits__content-cards-item-texts-title">
                                    {benefit.title}
                                </Text>
                                <Text as="p" className="benefits__content-cards-item-texts-description">
                                    {benefit.description}
                                </Text>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.aside>
        </motion.main>
    </Container>
}