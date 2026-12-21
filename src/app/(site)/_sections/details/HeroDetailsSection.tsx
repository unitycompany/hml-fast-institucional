"use client";
import { useState, useEffect, memo } from "react";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { DotsThreeIcon } from "@phosphor-icons/react/dist/ssr";
import { motion } from "framer-motion";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";
import { openLightbox } from "@/components/ui/Lightbox";

const Container = styled.section<{ $colorCompany?: string }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 48px;
    padding: var(--fast-top) 0 var(--space-5);

    @media (max-width: 768px) {
        flex-direction: column-reverse;
        gap: 32px;
    }

    & .content__left, & .content__right {
        min-width: 0;
        @media (max-width: 768px) {
            width: 100%;
            flex: auto;
        }
    }

    & .content__left {
        display: flex;
        align-items: flex-start;
        justify-content: center;
        flex-direction: column;
        flex: 1;
        gap: 32px;

        &-company {
            display: flex;
            flex-direction: row;
            align-items: center;
            gap: 16px;
            width: 100%;

            @media (max-width: 768px) {
                gap: 16px;
            }

            &-profile {
                border: 3px solid ${({ $colorCompany }) => $colorCompany || '#f5f5f5'};
                width: 56px;
                height: 56px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s ease;

                &:hover {
                    transform: scale(1.05);
                }

                @media (max-width: 768px) {
                    width: 46px;
                    height: 46px;
                }

                & img {
                    width: 38px;
                    height: 38px;
                    object-fit: contain;
                    object-position: center;
                    transition: transform 0.3s ease;

                    @media (max-width: 768px) {
                        width: 28px;
                        height: 28px;
                    }
                }
            }

            &-infos {
                display: flex;
                align-items: flex-start;
                justify-content: center;
                flex-direction: column;
                gap: 6px;
                width: 80%;

                &-title {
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

                &-description {
                    font-size: 14px;
                    line-height: 110%;
                    font-weight: 400;
                    letter-spacing: -0.5px;
                    color: var(--color-muted);
                    font-family: var(--font-display);

                    @media (max-width: 768px) {
                        font-size: 12px;
                    }
                }
            }
        }

        &-texts {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            gap: 24px;

            @media (max-width: 768px) {
                align-items: center;
            }
            
            &-title {
                font-size: 48px;
                line-height: 100%;
                font-weight: 400;
                letter-spacing: -2px;
                color: var(--color-dark);
                font-family: var(--font-display);

                @media (max-width: 768px) {
                    font-size: 28px;
                    letter-spacing: -1px;
                    text-align: center;
                }

                &-image {
                    display: inline-block;
                    vertical-align: middle;
                    width: 120px;
                    height: 48px;
                    border-radius: 999px;
                    overflow: hidden;
                    margin: 0 12px;
                    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);

                    &:hover {
                        transform: scale(1.08);
                    }

                    @media (max-width: 768px) {
                        width: 80px;
                        height: 32px;
                        margin: 0 6px;
                    }

                    & img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        object-position: center;
                        filter: contrast(120%);
                        transition: transform 0.5s ease;
                    }

                    &:hover img {
                        transform: scale(1.1);
                    }
                }
            }

            &-description {
                font-size: 20px;
                line-height: 120%;
                font-weight: 400;
                letter-spacing: -0.5px;
                color: var(--color-muted);
                font-family: var(--font-display);

                @media (max-width: 768px) {
                    font-size: 16px;
                    text-align: center;
                }
            }
        }
    }

    & .content__right {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: space-between;
        position: relative;
        gap: 24px;

        &-image {
            width: 85%;
            height: 480px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
            border-radius: var(--radius-imagem);

            @media (max-width: 768px) {
                height: auto;
                aspect-ratio: 1;
                width: 100%;
            }

            & > img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center;
                border-radius: var(--radius-imagem);
                transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
            }

            &:hover > img {
                transform: scale(1.03);
            }
        }

        &-grafic {
            width: 180px;
            padding: 22px 20px;
            border-radius: var(--radius-imagem);
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            gap: 14px;
            position: absolute;
            right: 0px;
            top: 60%;
            transform: translateY(-50%);
            z-index: 2;
            background-color: var(--color-bg);
            box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.10);

            @media (max-width: 768px) {
                width: min(150px, 48%);
                padding: 14px 12px;
                top: auto;
                bottom: 12px;
                right: 12px;
                transform: none;
                gap: 12px;
            }

            &-header {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;

                &-title {
                    font-size: 16px;
                    line-height: 100%;
                    font-weight: 500;
                    letter-spacing: -1px;
                    color: var(--color-dark);
                    text-align: center;
                    font-family: var(--font-body);

                    @media (max-width: 768px) {
                        font-size: 14px;
                    }
                }
            }

            &-container {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100px;

                @media (max-width: 768px) {
                    height: 80px;
                }

                &-chart {
                    width: 100%;
                    height: 100%;
                    transform: rotate(-90deg);

                    &-progress {
                        animation: donutProgress 6.5s ease-out forwards;
                    }

                    &-text {
                        transform: rotate(90deg);
                        transform-origin: 70px 70px;
                        font-size: 28px;
                        font-weight: 500;
                        font-family: var(--font-display);
                        fill: var(--color-dark);
                        letter-spacing: -1.5px;

                        @media (max-width: 768px) {
                            font-size: 28px;
                        }
                    }
                }
            }

            @keyframes donutProgress {
                from {
                    stroke-dashoffset: 339.292;
                }
            }

            &-info {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-direction: row;
                gap: 8px;

                &-dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background-color: ${({ $colorCompany }) => $colorCompany || '#f5f5f5'};

                    @media (max-width: 768px) {
                        width: 8px;
                        height: 8px;
                    }
                }

                &-description {
                    font-size: 14px;
                    line-height: 110%;
                    font-weight: 400;
                    letter-spacing: -0.5px;
                    color: var(--color-muted);
                    font-family: var(--font-display);

                    @media (max-width: 768px) {
                        font-size: 12px;
                    }
                }
            }
        }

        &-advantage {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 24px;

            @media (max-width: 768px) {
                display: none;
            }

            &-item {
                display: flex;
                align-items: flex-start;
                justify-content: flex-start;
                gap: 18px;
                flex: 1;
                padding: 12px;
                border-radius: 16px;
                margin: -12px;
                transition: background-color 0.3s ease, transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);

                &:hover {
                    background-color: rgba(0, 0, 0, 0.02);
                    transform: translateY(-2px);
                }

                @media (max-width: 768px) {
                    flex-direction: column;
                    gap: 12px;
                }

                &-number {
                    font-size: 48px;
                    line-height: 100%;
                    font-weight: 300;
                    letter-spacing: -4px;
                    transition: transform 0.3s ease;

                    .content__right-advantage-item:hover & {
                        transform: scale(1.05);
                    }

                    @media (max-width: 768px) {
                        font-size: 38px;
                    }
                }

                &-div {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: center;
                    gap: 8px;

                    &-title {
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
    
                    &-description {
                        font-size: 14px;
                        line-height: 110%;
                        font-weight: 400;
                        letter-spacing: -0.5px;
                        color: var(--color-muted);
                        font-family: var(--font-display);
                    }
                }
            }
        }
    }
`

interface HeroDetailsSectionProps {
    companyImage: string;
    companyTitle: string;
    companyDescription: string;
    colorCompany?: string;
    // Título dinâmico com imagem inline
    titleBefore: string;
    titleImage: string;
    titleAfter: string;
    description: string;
    productImage?: string;
    graficTitle?: string;
    graficDescription?: string;
    graficPercentage?: number;
    advantages?: Array<{
        number: number;
        title: string;
        description: string;
    }>;
}

export default function HeroDetailsSection({
    companyImage,
    companyTitle,
    companyDescription,
    colorCompany,
    titleBefore,
    titleImage,
    titleAfter,
    description,
    productImage,
    graficTitle,
    graficDescription,
    graficPercentage = 0,
    advantages = []
}: HeroDetailsSectionProps) {
    const { t } = useIdioma();
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (graficPercentage / 100) * circumference;

    const [displayPercentage, setDisplayPercentage] = useState(0);

    useEffect(() => {
        const duration = 6500; // 6.5s igual à animação CSS
        const startTime = performance.now();
        const startValue = 0;
        const endValue = graficPercentage;

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing ease-out
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(startValue + (endValue - startValue) * easeOut);
            
            setDisplayPercentage(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [graficPercentage]);

    return <Container $colorCompany={colorCompany}>
        <motion.aside 
            className="content__left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
            
            <motion.div
                className="content__left-texts"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            >
                <Text as="h1" className="content__left-texts-title">
                    {titleBefore}
                    <motion.span 
                        className="content__left-texts-title-image"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.4 }}
                    >
                        <img src={titleImage} alt="" loading="eager" decoding="async" />
                    </motion.span>
                    {titleAfter}
                </Text>
                <Text as="p" className="content__left-texts-description fast-lead">
                    {description}
                </Text>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
                >
                    <Button variant="contact" className="content__left-texts-button" onClick={() => openContactConversionPopup({ buttonId: "produto_hero_contato", section: "hero-detalhes", label: "Entrar em contato" })}>
                        {t("Entrar em contato")}
                    </Button>
                </motion.div>
                <motion.div 
                    className="content__left-company"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
                >
                    <div className="content__left-company-profile">
                        <img src={companyImage} alt={companyTitle} loading="lazy" decoding="async" />
                    </div>
                    <div className="content__left-company-infos">
                        <Text as="h4" className="content__left-company-infos-title">
                            {companyTitle}
                        </Text>
                        {/* <Text as="p" className="content__left-company-infos-description">
                            {companyDescription}
                        </Text> */}
                    </div>
                </motion.div>
            </motion.div>
        </motion.aside>
        <motion.article 
            className="content__right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
        >
            <motion.div 
                className="content__right-image"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            >
                <img src={productImage} loading="lazy" decoding="async" alt="" onClick={() => productImage && openLightbox(productImage)} style={{ cursor: "zoom-in" }} />
            </motion.div>
            <motion.aside 
                className="content__right-grafic"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.4 }}
            >
                <div className="content__right-grafic-header">
                    <Text as="span" className="content__right-grafic-header-title">
                        {graficTitle}
                    </Text>
                </div>  
                <div className="content__right-grafic-container">
                    <svg viewBox="0 0 140 140" className="content__right-grafic-container-chart">
                        {/* Background circle */}
                        <circle
                            cx="70"
                            cy="70"
                            r={radius}
                            fill="none"
                            stroke="#f5f5f5"
                            strokeWidth="20"
                        />
                        {/* Progress circle */}
                        <circle
                            cx="70"
                            cy="70"
                            r={radius}
                            fill="none"
                            stroke={colorCompany || '#f5f5f5'}
                            strokeWidth="20"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            className="content__right-grafic-container-chart-progress"
                        />
                        {/* Percentage text */}
                        <text
                            x="70"
                            y="70"
                            textAnchor="middle"
                            dominantBaseline="central"
                            className="content__right-grafic-container-chart-text"
                        >
                            {displayPercentage}%
                        </text>
                    </svg>
                </div>
                <main className="content__right-grafic-info">
                    <div className="content__right-grafic-info-dot"></div>
                    <Text as="span" className="content__right-grafic-info-description">
                        {graficDescription}
                    </Text>
                </main>
            </motion.aside>
            <motion.div 
                className="content__right-advantage"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
            >
                {
                    advantages.map((advantage, index) =>(
                        <motion.div 
                            key={index} 
                            className="content__right-advantage-item"
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ 
                                duration: 0.4, 
                                ease: [0.4, 0, 0.2, 1], 
                                delay: 0.6 + (index * 0.1) 
                            }}
                        >
                            <span className="content__right-advantage-item-number">{advantage.number}%</span>
                            <div className="content__right-advantage-item-div"> 
                                <Text as="h4" className="content__right-advantage-item-div-title">{advantage.title}</Text>
                                <Text as="p" className="content__right-advantage-item-div-description">{advantage.description}</Text>
                            </div>
                        </motion.div>
                    ))
                }
            </motion.div>
        </motion.article>
    </Container>
}
