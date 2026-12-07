"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr";
import { useIdioma } from "@/i18n/useIdioma";
import { LOJAS_ES } from "../es";

const CardSearchContainer = styled.article`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row;
    gap: 16px;
    cursor: pointer;
    outline: none;
    border-radius: 12px;
    padding: 6px;
    border: 1px solid transparent;
    transition: all 180ms ease;

    &:hover {
        border: 1px solid #f5f5f5;
    }

    &:focus-visible {
        border: 1px solid #f5f5f5;
    }

    @media (max-width: 768px) {
        gap: 12px;
    }

    & .card__image {
        position: relative;
        width: 100px;
        height: 82px;
        border-radius: 8px;
        overflow: hidden;

        @media (max-width: 768px) {
            width: 100px;
            height: 82px;
        }
        
        & img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        &.is-coming-soon {
            background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        &-badge {
            font-size: 12px;
            font-weight: 600;
            font-family: var(--font-display);
            color: var(--color-muted);
            letter-spacing: -0.2px;
            padding: 4px 10px;
            border-radius: 100px;
            background: rgba(255, 255, 255, 0.8);
            border: 1px solid #e0e0e0;
        }

        &-dot {
            position: absolute;
            bottom: 6px;
            right: 6px;
            width: 12px;
            height: 12px;
            background-color: var(--color-muted);
            border-radius: 50%;

            animation: cardSearchDotPulse 1.6s ease-in-out infinite;
        }

        &-dot.is-open {
            background-color: var(--color-success, #1a7f37);
        }

        &-dot.is-closed {
            background-color: var(--color-danger, #e5484d);
        }
    }

    @keyframes cardSearchDotPulse {
        0% {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.18);
        }
        70% {
            transform: scale(1.15);
            opacity: 0.85;
            box-shadow: 0 0 0 12px rgba(0, 0, 0, 0);
        }
        100% {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 0 0 0 rgba(0, 0, 0, 0);
        }
    }

    & .card__texts {
        display: flex;
        flex-direction: column;
        gap: 4px;
        align-items: flex-start;
        justify-content: center;
        width: 100%;

        & > h2 {
            font-size: 20px;
            line-height: 120%;
            font-weight: 500;
            letter-spacing: -0.5px;
            color: var(--color-dark);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 18px;
            }
        }

        & > span {
            font-size: 14px;
            line-height: 120%;
            font-weight: 500;
            letter-spacing: -0.25px;
            color: var(--color-dark);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 12px;
            }
        }

        & > p {
            font-size: 14px;
            line-height: 120%;
            font-weight: 400;
            letter-spacing: -0.5px;
            color: var(--color-muted);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 12px;
            }
        }
    }

    /* Selo da loja mais próxima (primeiro resultado por distância) */
    &.is-mais-proxima { border-color: var(--btn-grafite, #2E3338); }

    /* mais específico que ".card__texts > span" (que pintava o texto de escuro) */
    & .card__texts > .card__mais-proxima {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        height: 22px;
        margin-bottom: 2px;
        padding: 0 9px 0 7px;
        border-radius: 6px;
        background: var(--btn-grafite, #2E3338);
        color: #FFFFFF;
        font-family: var(--font-body);
        font-size: 11px;
        font-weight: 600;
        line-height: 1;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        white-space: nowrap;

        & svg { width: 12px; height: 12px; flex-shrink: 0; }
    }
`

interface CardSearchProps {
    id: string;
    nome: string;
    adress: string;
    imageUrl: string;
    km?: number;
    hours?: string;
    weekendHours?: string;
    comingSoon?: boolean;
    /** primeiro resultado da busca por distância */
    maisProxima?: boolean;
    onSelect?: (id: string) => void;
}

function parseTimeRange(text?: string) {
    if (!text) return null;
    const rx = /(\d{1,2})(?:h|:)?(\d{2})?\s*(?:às|as|\-|a)\s*(\d{1,2})(?:h|:)?(\d{2})?/i;
    const match = text.match(rx);
    if (!match) return null;
    const h1 = Number(match[1]);
    const m1 = match[2] ? Number(match[2]) : 0;
    const h2 = Number(match[3]);
    const m2 = match[4] ? Number(match[4]) : 0;
    if ([h1, m1, h2, m2].some((n) => Number.isNaN(n))) return null;
    return { open: h1 * 60 + m1, close: h2 * 60 + m2 };
}

function isOpenNow(params: { now: Date; hours?: string; weekendHours?: string }) {
    const { now, hours, weekendHours } = params;
    const day = now.getDay();
    const minutesNow = now.getHours() * 60 + now.getMinutes();
    const weekRange = parseTimeRange(hours);
    const satRange = parseTimeRange(weekendHours);
    const todayRange = day === 6 ? satRange : day === 0 ? null : weekRange;
    return !!todayRange && minutesNow >= todayRange.open && minutesNow < todayRange.close;
}

export default function CardSearch({
    id,
    nome,
    adress,
    imageUrl,
    km,
	hours,
	weekendHours,
    comingSoon,
    maisProxima,
    onSelect
}: CardSearchProps) {
  const { t, idioma } = useIdioma(LOJAS_ES);
	const open = isOpenNow({ now: new Date(), hours, weekendHours });
    const handleSelect = () => onSelect?.(id);
    const hasHours = Boolean(hours || weekendHours);
    const statusText = comingSoon ? t("Em breve") : hasHours ? t(open ? "Aberta agora" : "Fechada agora") : "";
    const hasKm = km != null && km >= 0 && isFinite(km);
    const distLabel = hasKm ? `${km.toFixed(1)}km ${t("de distância")}` : "";

    return (
        <CardSearchContainer
            role="button"
            tabIndex={0}
            onClick={handleSelect}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    handleSelect();
                }
            }}
            aria-label={`${maisProxima ? `${t("Mais próxima")}: ` : ""}${t("Selecionar loja")} ${nome}${statusText ? ` - ${statusText}` : ""}${hasKm ? ` - ${distLabel}` : ""}`}
            className={maisProxima ? "is-mais-proxima" : undefined}
        >
        <figure className={`card__image${comingSoon ? " is-coming-soon" : ""}`}>
            {comingSoon ? (
                <span className="card__image-badge">{t("Em breve")}</span>
            ) : (
                <>
                    {hasHours && <div
                        className={`card__image-dot ${open ? "is-open" : "is-closed"}`} 
                        role="status"
                        aria-label={statusText}
                    ></div>}
                    <img 
                        src={imageUrl} 
                        alt={`${t("Foto da loja")} ${nome}`} 
                        title={`${t("Loja")} ${nome}`}
                        loading="lazy" 
                        decoding="async"
                    />
                </>
            )}
        </figure>
        <div className="card__texts">
            {maisProxima ? <span className="card__mais-proxima"><MapPinIcon weight="fill" aria-hidden="true" />{t("Mais próxima")}</span> : null}
            <Text as="h2">{nome}</Text>
            {comingSoon ? (
                <Text as="span" style={{ color: "var(--color-muted)", fontStyle: "italic" }}>{t("Em implantação")}</Text>
            ) : hasKm ? (
                <Text as="span" aria-label={distLabel}>{km.toFixed(1)}{idioma === "es" ? "KM de distancia" : "KM de distância"}</Text>
            ) : null}
            <Text as="p">{t(adress)}</Text>
        </div>
    </CardSearchContainer>
    );
}
