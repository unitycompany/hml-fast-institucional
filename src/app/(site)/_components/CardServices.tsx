"use client";
import Button from "@/components/ui/Button";
import PublicImage from "@/components/ui/PublicImage";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { useIdioma } from "@/i18n/useIdioma";
import ExportedImage from "next-image-export-optimizer";
import { useRouter } from "next/navigation";

const Card = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 100%;
    gap: 8px;
    cursor: pointer;

    @keyframes cardImageShine {
        0% {
            transform: translateX(-140%) skewX(-18deg);
            opacity: 0;
        }
        30% {
            opacity: 0;
        }
        40% {
            opacity: 0.85;
        }
        60% {
            opacity: 0.85;
        }
        70% {
            opacity: 0;
        }
        100% {
            transform: translateX(260%) skewX(-18deg);
            opacity: 0;
        }
    }

    & .card__image {
        width: 100%;
        height: 260px;
        border-radius: 12px;
        overflow: hidden;
        position: relative;
        isolation: isolate;

        &::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(
                110deg,
                transparent 0%,
                rgba(255, 255, 255, 0.10) 45%,
                rgba(255, 255, 255, 0.18) 50%,
                rgba(255, 255, 255, 0.10) 55%,
                transparent 100%
            );
            width: 40%;
            left: -60%;
            pointer-events: none;
            opacity: 0;
            will-change: transform, opacity;
            animation: cardImageShine 6.5s ease-in-out infinite;
        }
    }

    /* Foto do produto inteira, centralizada sobre fundo branco, igual ao resto do card (fotos com fundo transparente) */
    & .card__image {
        background-color: var(--color-bg);
    }

    & .card__image-img {
        width: 100%;
        height: 100%;
        padding: 36px 48px 48px;
        object-fit: contain;
        object-position: center;
    }

    @media (prefers-reduced-motion: reduce) {
        & .card__image::after {
            animation: none;
            opacity: 0;
        }
    }

    & .card__logo-absolute {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 64px;
        height: 64px;
        border-radius: 99px;
        background-color: var(--color-bg);
        border: 6px solid #F9F9F9;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.8s ease-in-out;

        &:hover {

            & img {
                width: 36px;
                height: 36px;   
                rotate: 360deg;
            }
        }

        & > img {
            width: 32px;
            height: 32px;
            object-fit: cover;
            object-position: center;
            transition: all 0.2s ease-in-out;
        }
    }

    & .card__infos {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        text-align: center;
        gap: 18px;
        /* altura mínima no lugar da fixa: título/descrição do CMS mais longos aumentam o cartão
           (e o flex: 1 iguala os cartões vizinhos) */
        min-height: 260px;
        flex: 1 0 auto;
        padding: 24px 48px;
        border-radius: 12px;
        background-color: var(--color-bg);

        @media (max-width: 768px) {
            padding: 24px;
        }

        &-title {
            font-size: 28px;
            font-weight: 400;
            color: var(--color-dark);
            font-family: var(--font-display);
            letter-spacing: -1px;
            max-width: 100%;
        }

        &-description {
            max-width: 100%;
            font-size: 16px;
            font-weight: 300;
            color: var(--color-muted);
            font-family: var(--font-display);
        }

        &-button {
            --btn-color: var(--color-dark);
            --btn-on: var(--color-bg);
            font-size: 16px;
        }
    }
`

interface CardServiceProps extends React.HTMLAttributes<HTMLDivElement> {
    image: string;
    title: string;
    description: string;
    href?: string;
}

function normalizeInternalHref(href: string) {
    const raw = href.trim();
    if (!raw) return "";

    // Keep absolute URLs untouched
    if (/^https?:\/\//i.test(raw)) return raw;

    // Split path from query/hash so we can enforce trailing slash only on the path
    const match = raw.match(/^([^?#]*)(.*)$/);
    const pathPart = match?.[1] ?? raw;
    const suffix = match?.[2] ?? "";

    const withLeadingSlash = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
    return `${withLeadingSlash}${suffix}`;
}

export default function CardService({
    image, 
    title,
    description,
    href,
    ...props
}: CardServiceProps) {
    const { t, rota } = useIdioma();
    const router = useRouter();
    const targetHref = href ? rota(normalizeInternalHref(href)) : "";

    const handleCardClick = () => {
        if (targetHref) router.push(targetHref);
    };

    return <Card
        {...props}
        role="article"
        aria-labelledby={`card-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
        onClick={handleCardClick}
    >
        <figure className="card__image">
            <ExportedImage 
                src={image} 
                alt={`${t("Imagem ilustrativa:")} ${title}`} 
                title={title}
                width={400} 
                height={260} 
                loading="lazy"
                className="card__image-img" 
            />
        </figure>
        <div className="card__logo-absolute" aria-hidden="true">
            <PublicImage src="/icon-fast-sistemas-construtivos.svg" alt="" title={t("Ícone Fast")} loading="lazy" />
        </div>
        <div className="card__infos">
            <Text as="h3" className="card__infos-title" id={`card-title-${title.replace(/\s+/g, '-').toLowerCase()}`}>{title}</Text>
            <Text as="p" className="card__infos-description">{description}</Text>
            <Button
                type="button"
                className="card__infos-button btn-amarelo"
                variant="outline"
                onClick={(e) => {
                    e.stopPropagation();
                    if (targetHref) router.push(targetHref);
                }}
                disabled={!targetHref}
                aria-disabled={!targetHref}
                aria-label={`${t("Conhecer mais sobre")} ${title}`}
            >   
                {t("Conhecer mais")}
            </Button>
        </div>
    </Card>
}