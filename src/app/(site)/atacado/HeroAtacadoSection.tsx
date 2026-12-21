"use client";
import { memo } from "react";
import { ButtonLink } from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { motion } from "framer-motion";
import { openLightbox } from "@/components/ui/Lightbox";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { ATACADO_ES } from "./es";

const SITE_ATACADO_URL = "https://hml-fast-atacado.vercel.app/#produtos";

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

            &-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;

                @media (max-width: 768px) {
                    justify-content: center;
                }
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

        &-metrics {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 24px;
            width: 100%;

            @media (max-width: 768px) {
                display: flex;
                flex-direction: row;
                justify-content: center;
                gap: 16px;
                width: 100%;
            }

            &-item {
                display: flex;
                align-items: flex-start;
                justify-content: flex-start;
                flex-direction: column;
                gap: 8px;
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
                    align-items: center;
                    text-align: center;
                    margin: 0;
                    padding: 16px 8px;

                    &:nth-child(n+3) {
                        display: none;
                    }
                }

                &-number {
                    font-size: 42px;
                    line-height: 100%;
                    font-weight: 300;
                    letter-spacing: -3px;
                    color: var(--color-dark);
                    font-family: var(--font-display);
                    transition: transform 0.3s ease;

                    .content__right-metrics-item:hover & {
                        transform: scale(1.05);
                    }

                    @media (max-width: 768px) {
                        font-size: 32px;
                        letter-spacing: -2px;
                    }
                }

                &-title {
                    font-size: 16px;
                    line-height: 120%;
                    font-weight: 500;
                    letter-spacing: -0.5px;
                    color: var(--color-dark);
                    font-family: var(--font-body);

                    @media (max-width: 768px) {
                        font-size: 13px;
                    }
                }
            }
        }
    }
`;

interface Metric {
    number: string;
    title: string;
}

interface HeroAtacadoSectionProps {
    companyImage: string;
    companyTitle: string;
    companyDescription: string;
    colorCompany?: string;
    titleBefore: string;
    titleImage: string;
    titleAfter: string;
    description: string;
    productImage?: string;
    metrics?: Metric[];
}

export default function HeroAtacadoSection({
    companyImage,
    companyTitle,
    companyDescription,
    colorCompany,
    titleBefore,
    titleImage,
    titleAfter,
    description,
    productImage,
    metrics = []
}: HeroAtacadoSectionProps) {
  const { t, rota } = useIdioma(ATACADO_ES);
  const contatoHref = rota("/contato/#contactForm");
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
                    className="content__left-texts-actions"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
                >
                    <ButtonLink
                        variant="contact"
                        className="content__left-texts-button"
                        href={contatoHref}
                        data-cta="hero_atacado_cta"
                        onClick={() => trackCta("atacado_hero_contato", contatoHref, "hero-atacado", t("Entrar em contato"))}
                    >
                        {t("Entrar em contato")}
                    </ButtonLink>
                    <ButtonLink
                        variant="outline"
                        href={SITE_ATACADO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cta="hero_atacado_site"
                        onClick={() => trackCta("atacado_hero_site", SITE_ATACADO_URL, "hero-atacado", t("Acessar site do Atacado"))}
                    >
                        {t("Acessar site do Atacado")}
                    </ButtonLink>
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
            <motion.div 
                className="content__right-metrics"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
            >
                {metrics.map((metric, index) => (
                    <motion.div 
                        key={index} 
                        className="content__right-metrics-item"
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                            duration: 0.4, 
                            ease: [0.4, 0, 0.2, 1], 
                            delay: 0.6 + (index * 0.1) 
                        }}
                    >
                        <span className="content__right-metrics-item-number">{metric.number}</span>
                        <Text as="h4" className="content__right-metrics-item-title">{metric.title}</Text>
                    </motion.div>
                ))}
            </motion.div>
        </motion.article>
    </Container>;
}
