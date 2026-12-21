"use client";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import { useRouter } from "next/navigation";

const Container = styled.div`
    width: 100%;
    height: 420px;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-direction: column;
    padding: 24px 26px;
    position: relative;
    border-radius: var(--radius-card);
    overflow: hidden;

    @media (max-width: 768px) {
        height: 220px;
        padding: 16px 8px;
        border-radius: var(--radius-card);
    }

    & .bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        border-radius: inherit;

        &::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(
                -300deg,
                rgba(0, 0, 0, 0.65) 0%,
                rgba(0, 0, 0, 0.20) 15%,
                rgba(0, 0, 0, 0.00) 100%
            );
            pointer-events: none;
            opacity: 0.9;
            transition: opacity 220ms ease;
        }

        & img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
            transform: scale(1);
            transition: transform 520ms ease;
        }
    }

    @media (hover: hover) {
        & .bg::after {
            opacity: 0;
        }
    }

    & .case__hover {
        position: absolute;
        bottom: 24px;
        left: 24px;
        display: flex;
        align-items: flex-start;
        justify-content: flex-start;
        flex-direction: column;
        gap: 12px;
        opacity: 0;
        transform: translateY(8px);
        transition: opacity 220ms ease, transform 220ms ease;
        pointer-events: none;

        @media (max-width: 768px) {
            bottom: 14px;
            left: 14px;
        }

        &-text {
            font-size: 22px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -0.5px;
            color: var(--color-on-photo);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }

    @media (hover: none) {
        & .case__hover {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
        }
    }

    &:hover {
        & .bg img {
            transform: scale(1.05);
        }

        & .bg::after {
            opacity: 1;
        }

        & .case__hover {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
        }
    }

    &:focus-within {
        & .case__hover {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
        }
    }

    &.is-clickable {
        cursor: pointer;
    }

    &.is-clickable:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.9);
        outline-offset: 3px;
    }
`

interface CardCasesProps {
    image: string;
    type: string;
    href?: string;
    onCtaClick?: () => void;
}

export default function CardCases({
    image,
    type,
    href,
    onCtaClick
}: CardCasesProps) {
    const { t, rota } = useIdioma();
    const router = useRouter();

    const handleNavigate = () => {
        if (onCtaClick) {
            onCtaClick();
            return;
        }

        if (href) {
            router.push(rota(href));
        }
    };

    const isClickable = Boolean(href || onCtaClick);

    return <Container
        className={isClickable ? "is-clickable" : undefined}
        role={isClickable ? "link" : "img"}
        tabIndex={isClickable ? 0 : undefined}
        aria-label={isClickable ? `${t("Ver case:")} ${type}` : `${t("Case de")} ${type}`}
        onClick={isClickable ? handleNavigate : undefined}
        onKeyDown={
            isClickable
                ? (event) => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleNavigate();
                    }
                }
                : undefined
        }
    >
        <div className="bg" aria-hidden="true">
            <img 
                src={image} 
                alt={`${t("Foto de case:")} ${type}`} 
                title={`${t("Case de")} ${type}`}
                loading="lazy" 
                decoding="async"
            />
        </div>
        <div className="case__hover">
            <Text as="span" className="case__hover-text" aria-hidden="true">
                {type}
            </Text>
        </div>
    </Container>;
}