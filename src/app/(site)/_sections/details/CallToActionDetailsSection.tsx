"use client";
import { ShoppingCartSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { motion } from "framer-motion";
import { useSectionMotionOnce } from "@/utils/motion";
import { memo } from "react";
import { openWithUtm } from "@/components/utm/UtmPersist";
import { openLightbox } from "@/components/ui/Lightbox";

const Container = styled(motion.section)`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 48px;
    padding: 4px;
    /* faixa sempre escura: o texto é sempre claro, em qualquer tema */
    background-color: #050505;
    border-radius: var(--radius-imagem);
    margin: 48px 0;
    
    @media (max-width: 768px) {
        flex-direction: column-reverse;
        gap: 16px;
    }

    & .cta__content {
        flex: 1;
        min-width: 0;
        max-width: 100%;
        & > div { max-width: 100%; }
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 24px;
        padding: 48px;

        @media (max-width: 768px) {
            padding: 24px 18px;
            gap: 16px;
        }

        & img {
            width: 180px;
            height: auto;

            @media (max-width: 768px) {
                width: 140px;
            }
        }

        &-title {
            font-size: 38px;
            line-height: 100%;
            font-weight: 400;
            letter-spacing: -1.5px;
            color: var(--color-on-photo);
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
            color: var(--color-muted-white);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }

        &-button {
            --btn-color: var(--color-on-photo)!important;
            --btn-on: #050505!important;
        }
    }

    & .cta__image {
        width: 60%;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        border-radius: var(--radius-card);
        position: relative;

        @media (max-width: 768px) {
            width: 100%;
        }   

        &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 80px;
            height: 100%;
            background: linear-gradient(90deg, var(--color-dark) 0%, transparent 100%);

            @media (max-width: 768px) {
                width: 100%;
                height: 100px;
                bottom: 0;
                top: auto;
                background: linear-gradient(0deg, var(--color-dark) 0%, transparent 100%);
            }
        }

        & img {
            width: 100%;
            height: 500px;
            object-fit: cover;
            object-position: center;

            @media (max-width: 768px) {
                height: 200px;
            }
        }
    }
`

interface CallToActionDetailsSectionProps {

}

export default function CallToActionDetailsSection({

}: CallToActionDetailsSectionProps) {
    const { t } = useIdioma();
    const sectionMotion = useSectionMotionOnce() as any;
    const enableMotion = Boolean(sectionMotion?.initial);

    return <Container {...sectionMotion}>
        <motion.aside 
            className="cta__content"
            {...(enableMotion
                ? {
                    initial: { opacity: 0, x: -30 },
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { amount: 0.3, once: true },
                    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                }
                : {})}
        >
            <motion.img 
                src='/logo-fast-sistemas-construtivos-2026-white.webp'
                loading="lazy"
                {...(enableMotion
                    ? {
                        initial: { opacity: 0, y: 15 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { amount: 0.3, once: true },
                        transition: { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
                    }
                    : {})}
            />
            <motion.div
                {...(enableMotion
                    ? {
                        initial: { opacity: 0, y: 20 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { amount: 0.3, once: true },
                        transition: { duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
                    }
                    : {})}
            >
                <Text as="h2" className="cta__content-title fast-section-title">
                    {t("Encontre essas e mais soluções para construção a seco")}
                </Text>
            </motion.div>
            <motion.div
                {...(enableMotion
                    ? {
                        initial: { opacity: 0, y: 20 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { amount: 0.3, once: true },
                        transition: { duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] },
                    }
                    : {})}
            >
                <Text as="p" className="cta__content-description fast-lead">
                    {t("Visite nossa loja online e descubra uma variedade de produtos de alta qualidade para construção a seco.")}
                </Text>
            </motion.div>
            <motion.div
                {...(enableMotion
                    ? {
                        initial: { opacity: 0, y: 15 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { amount: 0.3, once: true },
                        transition: { duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
                    }
                    : {})}
            >
                <Button variant="solid" className="cta__content-button btn-loja-vermelho" onClick={() => openWithUtm('https://shop.fastsistemasconstrutivos.com.br', '_blank')}>
                    {t("Visitar loja")}
                    <ShoppingCartSimpleIcon className="botao-carrinho" weight="bold" aria-hidden="true" />
                </Button>
            </motion.div>
        </motion.aside>
        <motion.aside 
            className="cta__image"
            {...(enableMotion
                ? {
                    initial: { opacity: 0, x: 40, scale: 0.98 },
                    whileInView: { opacity: 1, x: 0, scale: 1 },
                    viewport: { amount: 0.3, once: true },
                    transition: { duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
                }
                : {})}
        >
            <img src='/others/caminhao-fast-sistemas-construtivos-3.webp' loading="lazy" decoding="async" onClick={() => openLightbox('/others/caminhao-fast-sistemas-construtivos-3.webp', t('Caminhão Fast Sistemas Construtivos'))} style={{ cursor: "zoom-in" }} />
        </motion.aside>
    </Container>
}