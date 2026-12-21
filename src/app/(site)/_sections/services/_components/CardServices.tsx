"use client";
import React from "react";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import Link from "next/link";

const Container = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: ${({ align }: { align?: string }) => align || 'flex-start'};
    justify-content: space-between;
    padding: 24px 26px;
    position: relative;
    height: 480px;
    border-radius: var(--card-radius-desktop, var(--radius-card));
    overflow: hidden;

    @media (max-width: 768px) {
        border-radius: var(--card-radius-mobile, var(--card-radius-desktop, var(--radius-card)));
        height: 320px;
        padding: 24px 22px;
        align-items: center;
    }

    &:hover {
        border-radius: var(--card-radius-desktop, var(--radius-card));

        @media (max-width: 768px) {
            border-radius: var(--card-radius-mobile, var(--card-radius-desktop, var(--radius-card)));
        }

        & .bg {
            transform: scale(1.04);
        }

        /* Mantém sombra igual ao estado padrão */
        & .bg::before {
            height: 80%;
        }

        & .bg::after {
            height: 80%;
            opacity: 0.5;
        }

        & .card__content-description {
            opacity: 1;
            transform: translateY(0);
            max-height: 88px;
            margin-top: 12px;
        }
    }

    &:focus-within {
        border-radius: var(--card-radius-desktop, var(--radius-card));

        @media (max-width: 768px) {
            border-radius: var(--card-radius-mobile, var(--card-radius-desktop, var(--radius-card)));
        }

        & .card__content-description {
            opacity: 1;
            transform: translateY(0);
            max-height: 88px;
            margin-top: 12px;
        }

        & .bg::before {
            height: 80%;
        }

        & .bg::after {
            height: 80%;
            opacity: 0.5;
        }
    }

    & .bg {
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        z-index: -1;
        transition: all 0.2s ease-in-out;

        &::before {
            content: "";
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 80%;
            /* Overlay preto profundo por padrão */
            background: linear-gradient(
                to bottom,
                rgba(0, 0, 0, 0) 5%,
                rgba(0, 0, 0, 0.5) 40%,
                rgba(0, 0, 0, 0.85) 65%,
                rgba(0, 0, 0, 0.95) 100%
            );
            pointer-events: none;
            transition: height 520ms ease;

            @media (prefers-reduced-motion: reduce) {
                transition: none;
            }

            @media (max-width: 768px) {
                height: 75%;
                background: linear-gradient(
                    to bottom,
                    rgba(0, 0, 0, 0) 5%,
                    rgba(0, 0, 0, 0.55) 40%,
                    rgba(0, 0, 0, 0.90) 70%,
                    rgba(0, 0, 0, 0.95) 100%
                );
            }
        }

        /* Camada extra para reforçar sombra */
        &::after {
            content: "";
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 80%;
            opacity: 0.5;
            pointer-events: none;

            background: linear-gradient(
                to bottom,
                rgba(0, 0, 0, 0) 15%,
                rgba(0, 0, 0, 0.7) 55%,
                rgba(0, 0, 0, 1) 100%
            );

            transition: height 520ms ease, opacity 520ms ease;

            @media (prefers-reduced-motion: reduce) {
                transition: none;
            }

            @media (max-width: 768px) {
                height: 75%;
                opacity: 0.5;
            }
        }

        & img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
        }
    }

    & .card__header {
        font-family: var(--font-display);
        font-size: 18px;
        line-height: 120%;
        color: var(--color-on-photo);

        @media (max-width: 768px) {
            font-size: 16px;
        }
    }

    & .card__content {
        display: flex;
        align-items: ${({ align }: { align?: string }) => align || 'flex-start'};
        text-align: ${({ align }: { align?: string }) => align || 'left'};
        justify-content: center;
        flex-direction: column;
        /* Importante: sem gap, senão a description reserva espaço mesmo com height 0 */
        gap: 0;

        @media (max-width: 768px) {
            align-items: center;
            text-align: center;
        }

        &-subtitle {
            font-size: 16px;
            line-height: 100%;
            font-family: var(--font-body);
            letter-spacing: -1px;
            color: var(--color-on-photo);
            font-weight: 200;
            margin-bottom: 4px;

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }

        &-title {
                        margin-bottom: 0;
            font-size: 36px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-on-photo);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 28px;
            }
        }

        &-description {
            font-size: 16px;
            line-height: 100%;
            font-weight: 300;
            letter-spacing: -0.2px;
            color: var(--color-on-photo);
            font-family: var(--font-display);
            max-width: 480px;

            /* Desktop: não ocupa espaço quando escondida */
            opacity: 0;
            transform: translateY(24px);
            max-height: 0;
            overflow: hidden;
            margin-top: 0;
            transition:
                opacity 520ms ease,
                transform 520ms ease,
                max-height 560ms ease,
                margin-top 560ms ease;

            @media (max-width: 768px) {
                font-size: 14px;
            }
        }
    }
`

const CardLink = styled(Link)`
    display: block;
    width: 100%;
    color: inherit;
    text-decoration: none;
`;

interface CardServicesProps {
    imageUrl: string;
    service: string;
    subtitle: string;
    title: string;
    align?: string;
    onClick?: () => void;
    href?: string;
    description?: string;
    borderRadiusDesktop?: string;
    borderRadiusMobile?: string;
}

export default function CardServices({
    imageUrl,
    service,
    subtitle,
    title,
    align,
    onClick,
    href,
    description,
    borderRadiusDesktop,
    borderRadiusMobile,
}: CardServicesProps) {
    const { t, rota } = useIdioma();
    const styleVars = {
        ...(borderRadiusDesktop ? { ["--card-radius-desktop" as any]: borderRadiusDesktop } : null),
        ...(borderRadiusMobile ? { ["--card-radius-mobile" as any]: borderRadiusMobile } : null),
    } as React.CSSProperties;

    const content = (
        <Container
            align={align}
            onClick={href ? undefined : onClick}
            style={{ cursor: href || onClick ? "pointer" : "default", ...styleVars }}
        >
        <div className="bg">
            <img 
                src={imageUrl} 
                alt={`${t("Imagem de")} ${service || title}`} 
                title={service || title}
                loading="lazy" 
                decoding="async"
            />
        </div>
        <div className="card__header">
            <Text as="span" className="card__header-title">
                {title}
            </Text>
        </div>
        <div className="card__content">
            <Text as="span" className="card__content-subtitle">
                {subtitle}
            </Text>
            <Text as="h2" className="card__content-title">
                {service}
            </Text>
            {description ? (
                <Text as="p" className="card__content-description">
                    {description}
                </Text>
            ) : null}
        </div>
        </Container>
    );

    if (href) {
        // Site de outra empresa do grupo: nova aba (UTMs e rastreio aplicados pelo UtmPersist no clique)
        const externo = /^https?:\/\//i.test(href);
        return (
            <CardLink
                href={externo ? href : rota(href)}
                target={externo ? "_blank" : undefined}
                rel={externo ? "noopener noreferrer" : undefined}
            >
                {content}
            </CardLink>
        );
    }

    return content;
}