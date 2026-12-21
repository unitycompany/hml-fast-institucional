"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import { MapPinIcon, HourglassIcon } from "@phosphor-icons/react/dist/ssr";
import { LogoEmail, LogoTelefone, LogoWhatsApp } from "@/components/icons/LogosOficiais";
import { useEffect, useMemo, useRef, useState } from "react";
import { trackCta } from "@/utils/cta";
import { openLightbox } from "@/components/ui/Lightbox";
import { useIdioma } from "@/i18n/useIdioma";
import { LOJAS_ES } from "../es";
import type { Idioma } from "@/i18n/idioma";

const CardContainer = styled.article`
    @keyframes cardDotPulse {
        0% {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 0 0 0 rgba(0, 0, 0, 0.18);
        }
        70% {
            transform: scale(1.15);
            opacity: 0.85;
            box-shadow: 0 0 0 10px rgba(0, 0, 0, 0);
        }
        100% {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 0 0 0 rgba(0, 0, 0, 0);
        }
    }

    @keyframes cardEnter {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 6px;
    border-radius: var(--radius-card);
    position: relative;
    border: 1px solid var(--color-border);
    outline: none;
    scroll-margin-top: 120px;
    transition: all 180ms ease;
    opacity: 0;
    transform: translateY(10px);

    &.is-visible {
        animation: cardEnter 420ms ease forwards;
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
        opacity: 1;
        transform: none;
    }

    &.is-selected {
        border-color: var(--color-primary, #111827);
        border: 2px solid var(--color-dark);
    }

    &:focus-visible {
        border: 2px solid var(--color-dark);
    }

    & .card__image {
        position: relative;
        width: 100%;
        height: 220px;
        border-radius: var(--radius-md);
        overflow: hidden;
        background-color: #f5f5f5;

        &-status {
            position: absolute;
            top: 6px;
            left: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 6px 10px;
            gap: 8px;
            background-color: var(--color-bg);
            border-radius: 8px;

            &-dot {
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background-color: var(--color-muted);

                animation: cardDotPulse 1.6s ease-in-out infinite;
            }

            &.is-open .card__image-status-dot {
                background-color: var(--color-success, #1a7f37);
            }

            &.is-closed .card__image-status-dot {
                background-color: var(--color-danger, #e5484d);
            }

            &-info {
                font-size: 14px;
                line-height: 120%;
                font-weight: 400;
                color: var(--color-dark);
                letter-spacing: -1px;
            }
        }

        &-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
        }
    }

    & .card__location {
        border: 2px solid #f5f5f5;
        background-color: var(--color-bg);
        width: 42px;
        height: 42px;
        border-radius: var(--radius-md);
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        right: 10px;
        top: 202px;
        transform: translateY(-50%);
        cursor: pointer;

        & > svg {
            width: 20px;
            height: 20px;
        }
    }

    & .card__info {
        width: 100%;
        display: flex;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 12px;
        flex-direction: column;
        padding: 12px;

        &-header {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
            gap: 4px;

            &-name {
                font-size: 20px;
                line-height: 110%;
                font-weight: 500;
                letter-spacing: -0.5px;
            }

            &-address {
                font-size: 14px;
                line-height: 120%;
                font-weight: 400;
                letter-spacing: -0.25px;
                color: var(--color-muted);
            }
        }

        &-list {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
            gap: 6px;
            list-style: none;
            padding: 6px 0;

            &-item {
                display: flex;
                align-items: flex-start;
                justify-content: flex-start;
                width: 100%;

                &-link {
                    border: none;
                    background: none;
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    gap: 10px;
                    text-decoration: none;
                    color: var(--color-muted);
                    font-size: 14px;
                    width: 100%;
                    padding: 2px 0;
                    transition: color 160ms ease;

                    /* ícones oficiais em bloco com fundo suave na cor de cada canal */
                    & .card__icone {
                        flex-shrink: 0;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 30px;
                        height: 30px;
                        border-radius: 9px;
                        transition: transform 160ms ease, filter 160ms ease;

                        & > svg { width: 17px; height: 17px; }
                    }

                    & .card__icone--email { background: #EAF2FF; }
                    & .card__icone--whatsapp { background: #E6F8EC; }
                    & .card__icone--telefone { background: #E8F6EC; }

                    &:hover { color: var(--color-dark); }
                    &:hover .card__icone { transform: scale(1.06); filter: saturate(1.2); }

                    @media (prefers-reduced-motion: reduce) {
                        & .card__icone { transition: none; }
                        &:hover .card__icone { transform: none; }
                    }

                    &-text {
                        font-size: 14px;
                        line-height: 120%;
                        font-weight: 400;
                        width: 100%;
                    }
                }
            }
        }

        &-hours {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
            gap: 2px;

            &-week {
                font-size: 14px;
                line-height: 120%;
                font-weight: 400;
                color: var(--color-muted);
                letter-spacing: -0.5px;

                & strong {
                    font-weight: 600;
                    color: var(--color-dark);
                }
            }

            &-weekends {
                font-size: 14px;
                line-height: 120%;
                font-weight: 400;
                color: var(--color-muted);
                letter-spacing: -0.5px;

                & strong {
                    font-weight: 600;
                    color: var(--color-dark);
                }
            }
        }
    }

    /* ── Coming Soon Card ── */
    &.is-coming-soon {
        border-color: #e8e8e8;

        & .card__image {
            background: linear-gradient(
                135deg,
                #f8f8f8 0%,
                #f0f0f0 25%,
                #f5f5f5 50%,
                #ebebeb 75%,
                #f2f2f2 100%
            );
            background-size: 400% 400%;
            animation: comingSoonShimmer 8s ease infinite;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        & .card__coming-soon-badge {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 10px 20px;
            border-radius: 100px;
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(8px);
            border: 1.5px solid #e0e0e0;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
            font-family: var(--font-display);
            font-size: 15px;
            font-weight: 600;
            letter-spacing: -0.3px;
            color: var(--color-dark);
            position: relative;
            z-index: 2;

            & > svg {
                width: 18px;
                height: 18px;
                color: var(--color-muted);
                animation: hourglassSpin 3s ease-in-out infinite;
            }
        }

        & .card__location {
            display: none;
        }

        & .card__info-list {
            display: none;
        }

        & .card__info-hours {
            display: none;
        }

        & .card__info-header-address {
            color: var(--color-muted);
            font-style: italic;
        }
    }

    @keyframes comingSoonShimmer {
        0%, 100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
    }

    @keyframes hourglassSpin {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(180deg); }
        50% { transform: rotate(180deg); }
        75% { transform: rotate(360deg); }
    }
`

const WEEKDAY_LABELS: Record<number, string> = {
    1: "seg",
    2: "ter",
    3: "qua",
    4: "qui",
    5: "sex",
    6: "sáb",
    0: "dom",
};

const WEEKDAY_LABELS_ES: Record<number, string> = {
  1: "lun",
  2: "mar",
  3: "mié",
  4: "jue",
  5: "vie",
  6: "sáb",
  0: "dom",
};

function pad2(n: number) {
    return String(n).padStart(2, "0");
}

function formatTimePt(minutesFromMidnight: number) {
    const h = Math.floor(minutesFromMidnight / 60);
    const m = minutesFromMidnight % 60;
    return m === 0 ? `${h}h` : `${h}h${pad2(m)}`;
}

function parseTimeRange(text?: string) {
    if (!text) return null;
    // Exemplos aceitos:
    // - 08h às 18h
    // - 08:00 às 18:00
    // - 8h às 18h
    const rx = /(\d{1,2})(?:h|:)?(\d{2})?\s*(?:às|as|\-|a)\s*(\d{1,2})(?:h|:)?(\d{2})?/i;
    const match = text.match(rx);
    if (!match) return null;
    const h1 = Number(match[1]);
    const m1 = match[2] ? Number(match[2]) : 0;
    const h2 = Number(match[3]);
    const m2 = match[4] ? Number(match[4]) : 0;
    if ([h1, m1, h2, m2].some((n) => Number.isNaN(n))) return null;
    return {
        open: h1 * 60 + m1,
        close: h2 * 60 + m2,
    };
}

function computeOpenStatus(params: {
    now: Date;
    weekRange: { open: number; close: number } | null;
    satRange: { open: number; close: number } | null;
    idioma: Idioma;
}) {
    const { now, weekRange, satRange, idioma } = params;
    const es = idioma === "es";
    const day = now.getDay(); // 0 dom ... 6 sáb
    const minutesNow = now.getHours() * 60 + now.getMinutes();

    const todayRange = day === 6 ? satRange : day === 0 ? null : weekRange;
    const isOpenNow = !!todayRange && minutesNow >= todayRange.open && minutesNow < todayRange.close;
    if (isOpenNow) {
        return { isOpen: true, label: es ? "Abierto ahora" : "Aberto agora" };
    }

    // Se não temos range, mostramos fechado sem previsão confiável
    if (!weekRange && !satRange) {
        return { isOpen: false, label: es ? "Cerrado por el momento" : "Fechado no momento" };
    }

    function nextOpeningFrom(base: Date) {
        // procura próximos 7 dias por uma janela válida
        for (let addDays = 0; addDays < 7; addDays++) {
            const d = new Date(base);
            d.setDate(base.getDate() + addDays);
            const dow = d.getDay();
            const range = dow === 6 ? satRange : dow === 0 ? null : weekRange;
            if (!range) continue;

            if (addDays === 0) {
                // hoje: só vale se ainda não passou do horário de abertura
                if (minutesNow < range.open) return { addDays, openMinutes: range.open, dow };
                continue;
            }

            return { addDays, openMinutes: range.open, dow };
        }
        return null;
    }

    const next = nextOpeningFrom(now);
    if (!next) return { isOpen: false, label: es ? "Cerrado por el momento" : "Fechado no momento" };

    const timeLabel = formatTimePt(next.openMinutes);
    if (next.addDays === 0) return { isOpen: false, label: es ? `Abre hoy a las ${timeLabel}` : `Abre hoje às ${timeLabel}` };
    if (next.addDays === 1) return { isOpen: false, label: es ? `Abre mañana a las ${timeLabel}` : `Abre amanhã às ${timeLabel}` };
    return { isOpen: false, label: es ? `Abre ${WEEKDAY_LABELS_ES[next.dow]} a las ${timeLabel}` : `Abre ${WEEKDAY_LABELS[next.dow]} às ${timeLabel}` };
}

interface CardProps {
    imageUrl?: string;
    id: string;
    mapUrl?: string;
    name: string;
    address?: string;
    email?: string;
    phone?: string | number;
    hours?: string;
    weekendHours?: string;
    isSelected?: boolean;
    enterDelayMs?: number;
    comingSoon?: boolean;
}

function formatBrazilPhone(rawDigits: string) {
    const digits = rawDigits.replace(/\D/g, "");
    if (!digits) return "";

    // Aceita: 5521992882282 (55 + DDD + 9 dígitos) ou 21992882282 (DDD + 9 dígitos)
    let country = "55";
    let national = digits;
    if (digits.startsWith("55") && digits.length >= 12) {
        national = digits.slice(2);
    }

    const ddd = national.slice(0, 2);
    const number = national.slice(2);

    if (ddd.length !== 2) return `+${country} ${digits}`;
    if (number.length === 9) return `+${country} (${ddd}) ${number.slice(0, 5)}-${number.slice(5)}`;
    if (number.length === 8) return `+${country} (${ddd}) ${number.slice(0, 4)}-${number.slice(4)}`;
    return `+${country} (${ddd}) ${number}`;
}

export default function Card({
    imageUrl,
    id,
    mapUrl,
    email,
    name,
    phone,
    hours,
    weekendHours,
    address,
    isSelected,
    enterDelayMs,
    comingSoon
}: CardProps) {
  const { t, idioma } = useIdioma(LOJAS_ES);
  // o horário da loja é dado ("08h às 18h"): só o conectivo muda ao mostrar
  const horario = (texto?: string) => (idioma === "es" && texto ? texto.replace(/\s+às\s+/g, " a ") : texto);
	const phoneDigits = String(phone ?? "").replace(/\D/g, "");
	const formattedPhone = formatBrazilPhone(phoneDigits);
	const whatsappNumber = phoneDigits;
    const whatsappMessage = encodeURIComponent(
        idioma === "es"
      ? `¡Hola! Vengo del sitio, de la página de tiendas, y vi la unidad "${name}". Me gustaría recibir algunas informaciones, por favor.`
      : `Olá! Vim pelo site, na página de lojas, e vi a unidade "${name}". Gostaria de algumas informações, por favor.`
    );

    const handleMapClick = () => {
        if (!mapUrl) return;
        trackCta(`lojas_mapa_${String(name).replace(/[^a-z0-9]+/gi, "_").toLowerCase()}`, mapUrl, "lojas_card", "Ver no mapa");
        window.open(mapUrl, "_blank", "noopener,noreferrer");
    };

	const weekRange = useMemo(() => parseTimeRange(hours), [hours]);
	const satRange = useMemo(() => parseTimeRange(weekendHours), [weekendHours]);
	const [now, setNow] = useState(() => new Date());
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		const id = window.setInterval(() => setNow(new Date()), 30_000);
		return () => window.clearInterval(id);
	}, []);

    useEffect(() => {
        if (isVisible) return;
        const target = cardRef.current;
        if (!target) return;
        if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
            setIsVisible(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.01, rootMargin: "0px" }
        );
        observer.observe(target);
        return () => observer.disconnect();
    }, [isVisible]);

	const openStatus = useMemo(
		() => computeOpenStatus({ now, weekRange, satRange, idioma }),
		[now, satRange, weekRange, idioma]
	);

    return (
        <CardContainer
            id={`store-card-${id}`}
            ref={cardRef}
            className={[
                isSelected ? "is-selected" : "",
                isVisible ? "is-visible" : "",
                comingSoon ? "is-coming-soon" : "",
            ]
                .filter(Boolean)
                .join(" ")}
            tabIndex={-1}
            aria-selected={isSelected}
            style={{ animationDelay: `${enterDelayMs ?? 0}ms` }}
        >
        <aside className="card__image">
            {comingSoon ? (
                <div className="card__coming-soon-badge">
                    <HourglassIcon weight="duotone" />
                    {t("Em breve")}
                </div>
            ) : (
                <>
                    {(weekRange || satRange) && <div className={`card__image-status ${openStatus.isOpen ? "is-open" : "is-closed"}`}>
                        <div className="card__image-status-dot"></div>
                        <Text as="span" className="card__image-status-info">
                            {openStatus.label}
                        </Text>
                    </div>}
                    {imageUrl ? (
                        <img 
                            className="card__image-img" 
                            src={imageUrl} 
                            alt={`${t("Foto da loja")} ${name}`} 
                            title={`${t("Loja")} ${name}`}
                            loading="lazy" 
                            decoding="async"
                            onClick={() => openLightbox(imageUrl!, `${t("Loja")} ${name}`)}
                            style={{ cursor: "zoom-in" }}
                        />
                    ) : null}
                </>
            )}
        </aside>
        {mapUrl && <button type="button" className="card__location" onClick={handleMapClick} aria-label={t("Ver no mapa")}>
            <MapPinIcon />
        </button>}
        <div className="card__info">
            <div className="card__info-header">
                <Text as="h3" className="card__info-header-name">
                    {name}
                </Text>
                <Text as="p" className="card__info-header-address">
                    {address && t(address)} 
                </Text>
            </div>
            <ul className="card__info-list">
                <li className="card__info-list-item">
                    {email ? (
                        <a href={`mailto:${email}`} className="card__info-list-item-link" target="_blank" rel="noreferrer">
                            <span className="card__icone card__icone--email" aria-hidden="true"><LogoEmail /></span>
                            <Text as="span" className="card__info-list-item-text">
                                {t("E-mail")}
                            </Text>
                        </a>
                    ) : null}
                </li>
                <li className="card__info-list-item">
                    {whatsappNumber ? (
                        <a
                            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                            className="card__info-list-item-link"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span className="card__icone card__icone--whatsapp" aria-hidden="true"><LogoWhatsApp /></span>
                            <Text as="span" className="card__info-list-item-text">
                                WhatsApp
                            </Text>
                        </a>
                    ) : null}
                </li>
                <li className="card__info-list-item">
                    {phone ? (
                        <a
                            href={`tel:+${phoneDigits}`}
                            className="card__info-list-item-link"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span className="card__icone card__icone--telefone" aria-hidden="true"><LogoTelefone /></span>
                            <Text as="span" className="card__info-list-item-text">
                                {formattedPhone || phone}
                            </Text>
                        </a>
                    ) : null}
                </li>
            </ul>
            {(hours || weekendHours) && <article className="card__info-hours">
                {hours && <Text as="h4" className="card__info-hours-week">
                    <strong>{t("Seg a Sex,")}</strong> {horario(hours)}
                </Text>}
                {weekendHours && <Text as="h4" className="card__info-hours-weekends">
                    <strong>{t("Sáb,")}</strong> {horario(weekendHours)}
                </Text>}
            </article>}
        </div>
    </CardContainer>
    );
}
