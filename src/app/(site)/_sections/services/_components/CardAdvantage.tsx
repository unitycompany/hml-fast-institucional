"use client";
import Icon from "@/components/icons/Icon";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";

const Container = styled.div`
    border-top: 1px solid var(--color-border);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-direction: column;
    padding-top: 18px;
    gap: 22px;
    transition: all 0.1s ease;

    @media (max-width: 768px){
        padding-top: 22px;
    }


    &:hover {
        border-top: 1px solid var(--color-brand-contrast);
        cursor: default;

        & .card__header > svg {
            color: var(--color-brand-contrast);
        }

        & .card__header-title {
            color: var(--color-brand-contrast);
        }
    }

    & .card__header {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 12px;
        width: 100%;

        & > svg {
            width: 30px;
            height: 30px;
            color: var(--color-primary);

            @media (max-width: 768px) {
                width: 24px;
                height: 24px;
            }
        }

        &-title {
            font-size: 28px;
            line-height: 100%;
            font-weight: 300;
            letter-spacing: -1px;
            color: var(--color-dark);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 22px;
            }
        }
    }

    & .card__description {
        font-size: 16px;
        line-height: 110%;
        font-weight: 300;
        letter-spacing: -0.3px;
        color: var(--color-muted);
        font-family: var(--font-display);

        @media (max-width: 768px) {
            font-size: 16px;
        }
    }
`

interface CardAdvantageProps {
    icon: React.ElementType;
    title: string;
    description: string;
}

export default function CardAdvantage({
    icon,
    title,
    description
}: CardAdvantageProps) {
    const titleId = `advantage-title-${title.replace(/\s+/g, '-').toLowerCase()}`;
    
    return <Container role="article" aria-labelledby={titleId}>
        <header className="card__header">
            <Icon 
                svg={icon}
                weight="light"
                aria-hidden="true"
            />
            <Text as="h4" id={titleId} className="card__header-title">
                {title}
            </Text>
        </header>
        <Text as="p" className="card__description">
            {description}
        </Text>
    </Container>
}