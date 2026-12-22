"use client";

/* Menu horizontal do cabeçalho (desktop, acima de 1100px) — modelo Saint-Gobain:
   itens no meio do cabeçalho; "O Grupo" e "Soluções" abrem um painel cinza de ponta a ponta.
   Abaixo de 1100px quem aparece é o menu lateral (Sidebar), alimentado pelos mesmos dados. */

import styled from "@emotion/styled";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import Icon from "@/components/icons/Icon";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { MENU_PRINCIPAL, ehExterno, visiveis, type MenuItem } from "./_data/menuPrincipal";

const Nav = styled.nav`
    flex: 1;
    display: flex;
    justify-content: center;
    height: 100%;

    & .nav__lista {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        align-items: stretch;
        height: 100%;
    }

    & .nav__item {
        display: flex;
    }

    & .nav__link {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 100%;
        padding: 0 14px;
        border: 0;
        background: none;
        cursor: pointer;
        font-family: var(--font-body);
        font-size: 15px;
        font-weight: 500;
        letter-spacing: -0.2px;
        color: var(--color-dark);
        text-decoration: none;
        white-space: nowrap;
        transition: opacity 220ms ease, color 220ms ease;

        & svg {
            font-size: 12px;
            transition: transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        /* Seta desce um pouco no hover (antes de abrir) */
        &:hover:not([aria-expanded="true"]) svg {
            transform: translateY(2px);
        }

        &::after {
            content: "";
            position: absolute;
            left: 14px;
            right: 14px;
            bottom: -1px;
            height: 3px;
            border-radius: 3px 3px 0 0;
            background: var(--color-dark);
            transform: scaleX(0);
            transform-origin: left;
            transition: transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        &:hover::after,
        &.is-active::after,
        &[aria-expanded="true"]::after {
            transform: scaleX(1);
        }

        &[aria-expanded="true"] svg {
            transform: rotate(180deg);
        }

        &:focus-visible {
            outline: 2px solid var(--color-dark);
            outline-offset: -4px;
        }
    }

    & .nav__link:is([aria-controls="menu-painel-grupo"], [aria-controls="menu-painel-solucoes"])::after {
        display: none;
    }

    /* Destaque: ao passar o mouse num item, os outros ficam mais apagados */
    & .nav__lista:hover .nav__item:not(:hover) > .nav__link {
        opacity: 0.45;
    }

    /* Painel: desce deslizando ao abrir */
    & .nav__painel:not([hidden]) {
        animation: nav-painel 280ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
    }

    & .nav__painel:not([hidden]) .nav__intro {
        animation: nav-surge 360ms cubic-bezier(0.2, 0.8, 0.2, 1) 60ms both;
    }

    /* Subitens entram em sequência */
    & .nav__painel:not([hidden]) .nav__sub > li {
        animation: nav-surge 360ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
    }
    & .nav__painel:not([hidden]) .nav__sub > li:nth-of-type(1) { animation-delay: 80ms; }
    & .nav__painel:not([hidden]) .nav__sub > li:nth-of-type(2) { animation-delay: 120ms; }
    & .nav__painel:not([hidden]) .nav__sub > li:nth-of-type(3) { animation-delay: 160ms; }
    & .nav__painel:not([hidden]) .nav__sub > li:nth-of-type(4) { animation-delay: 200ms; }
    & .nav__painel:not([hidden]) .nav__sub > li:nth-of-type(5) { animation-delay: 240ms; }
    & .nav__painel:not([hidden]) .nav__sub > li:nth-of-type(6) { animation-delay: 280ms; }
    & .nav__painel:not([hidden]) .nav__sub > li:nth-of-type(n+7) { animation-delay: 320ms; }

    & :is(#menu-painel-grupo, #menu-painel-solucoes) .nav__sublink:is(:hover, :focus-visible) {
        box-shadow: none;
    }

    @keyframes nav-painel {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: none; }
    }

    @keyframes nav-surge {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: none; }
    }

    @media (prefers-reduced-motion: reduce) {
        & .nav__link, & .nav__link svg, & .nav__link::after { transition: none; }
        & .nav__painel:not([hidden]),
        & .nav__painel:not([hidden]) .nav__intro,
        & .nav__painel:not([hidden]) .nav__sub > li { animation: none; }
        & .nav__sublink, & .nav__sublink > svg, & .nav__sublink-titulo { transition: none; }
    }

    /* Painel cinza de ponta a ponta (posicionado em relação ao <header>, que é fixed) */
    & .nav__painel {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--color-gray-surface, #f4f5f7);
        border-top: 1px solid var(--color-border);
        border-bottom: 1px solid var(--color-border);
        box-shadow: 0 18px 30px rgba(0, 0, 0, 0.06);
    }

    & .nav__painel[hidden] {
        display: none;
    }

    & .nav__painel-in {
        max-width: 1280px;
        margin: 0 auto;
        padding: 28px 32px 32px;
        display: grid;
        grid-template-columns: 260px 1fr;
        gap: 40px;
    }

    & .nav__intro {
        padding-right: 32px;
        border-right: 1px solid var(--color-border);

        & strong {
            display: block;
            margin-bottom: 8px;
            font-family: var(--font-display);
            font-size: 20px;
            letter-spacing: -0.4px;
            color: var(--color-dark);
        }

        & p {
            margin: 0;
            font-family: var(--font-body);
            font-size: 14px;
            line-height: 1.5;
            color: var(--color-muted);
        }
    }

    & .nav__sub {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 4px 28px;
        align-content: start;
    }

    & .nav__sublink {
        display: flex;
        gap: 12px;
        align-items: flex-start;
        padding: 10px 8px;
        margin: 0 -8px;
        border-radius: 10px;
        text-decoration: none;
        color: var(--color-dark);
        transition: background-color 220ms ease, box-shadow 220ms ease;

        /* Hover: fundo claro + barra grafite à esquerda; ícone cresce e título desliza */
        &:hover,
        &:focus-visible {
            background: var(--color-bg);
            box-shadow: inset 3px 0 0 var(--btn-grafite, #2E3338);

            & > svg { transform: scale(1.15); }
            & .nav__sublink-titulo { transform: translateX(4px); }
        }

        &:active { background: #ECEEF0; }

        & > svg {
            flex-shrink: 0;
            font-size: 20px;
            margin-top: 2px;
            transition: transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        /* símbolo real da empresa no lugar do ícone */
        & > .logo-empresa {
            flex-shrink: 0;
            width: 26px;
            height: 26px;
            margin-top: 0;
            object-fit: contain;
        }

        & .nav__sublink-titulo {
            display: block;
            font-family: var(--font-body);
            font-size: 15px;
            font-weight: 600;
            letter-spacing: -0.2px;
            transition: transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        & .nav__sublink-desc {
            display: block;
            margin-top: 2px;
            font-family: var(--font-body);
            font-size: 13px;
            line-height: 1.35;
            color: var(--color-muted);
        }
    }
`;

const semBarra = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

function LinkMenu({ item, local, className, children, onNavigate }: { item: MenuItem; local: string; className?: string; children: ReactNode; onNavigate?: () => void }) {
    const { t, rota } = useIdioma();
    const externo = ehExterno(item.href);
    const href = externo ? item.href : rota(item.href);
    const onClick = () => trackCta(item.id, href, local, item.label);

    if (externo) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={className} data-cta={item.id} onClick={onClick}
               aria-label={`${t(item.label)} ${t("(abre em nova aba)")}`}>
                {children}
            </a>
        );
    }
    return (
        <Link href={href} prefetch={false} className={className} data-cta={item.id} onClick={onClick} onNavigate={onNavigate}>
            {children}
        </Link>
    );
}

export default function NavDesktop({ className }: { className?: string }) {
    const { t, rota } = useIdioma();
    const pathname = usePathname() || "/";
    const [aberto, setAberto] = useState<string | null>(null);
    const navRef = useRef<HTMLElement>(null);
    const podeHover = useRef(false);

    useEffect(() => {
        podeHover.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    }, []);

    // Fecha ao trocar de página
    useEffect(() => setAberto(null), [pathname]);

    // Fecha ao clicar fora ou apertar Esc
    useEffect(() => {
        if (!aberto) return;
        const fora = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) setAberto(null);
        };
        const esc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setAberto(null);
        };
        document.addEventListener("mousedown", fora);
        document.addEventListener("keydown", esc);
        return () => {
            document.removeEventListener("mousedown", fora);
            document.removeEventListener("keydown", esc);
        };
    }, [aberto]);

    const ativo = (href: string) => !!href && !ehExterno(href) && semBarra(pathname) === semBarra(rota(href).split("#", 1)[0]);

    return (
        <Nav ref={navRef} className={className} aria-label={t("Menu principal")} onMouseLeave={() => podeHover.current && setAberto(null)}>
            <ul className="nav__lista">
                {MENU_PRINCIPAL.map((entrada) => {
                    if (entrada.itens) {
                        const itens = visiveis(entrada.itens);
                        if (!itens.length) return null;
                        const open = aberto === entrada.id;
                        const painelId = `menu-painel-${entrada.id}`;
                        return (
                            <li key={entrada.id} className="nav__item" onMouseEnter={() => podeHover.current && setAberto(entrada.id)}>
                                <button
                                    type="button"
                                    className={`nav__link${itens.some((i) => ativo(i.href)) ? " is-active" : ""}`}
                                    aria-expanded={open}
                                    aria-controls={painelId}
                                    data-cta={`menu_${entrada.id}`}
                                    onClick={() => setAberto(open ? null : entrada.id)}
                                >
                                    {t(entrada.label)}
                                    <CaretDownIcon aria-hidden="true" />
                                </button>
                                <div id={painelId} className="nav__painel" hidden={!open}>
                                    <div className="nav__painel-in">
                                        {entrada.intro ? (
                                            <div className="nav__intro">
                                                <strong>{t(entrada.intro.titulo)}</strong>
                                                <p>{t(entrada.intro.texto)}</p>
                                            </div>
                                        ) : <div />}
                                        <ul className="nav__sub">
                                            {itens.map((item) => (
                                                <li key={item.id}>
                                                    <LinkMenu item={item} local="header_submenu" className="nav__sublink" onNavigate={() => setAberto(null)}>
                                                        {item.icon ? <Icon svg={item.icon} style={{ color: item.colorKey }} aria-hidden="true" /> : null}
                                                        <span>
                                                            <span className="nav__sublink-titulo">{t(item.label)}</span>
                                                            {item.descricao ? <span className="nav__sublink-desc">{t(item.descricao)}</span> : null}
                                                        </span>
                                                    </LinkMenu>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </li>
                        );
                    }
                    if (!entrada.href) return null;
                    const item: MenuItem = { id: `menu_${entrada.id}`, label: entrada.label, href: entrada.href };
                    return (
                        <li key={entrada.id} className="nav__item" onMouseEnter={() => podeHover.current && setAberto(null)}>
                            <LinkMenu item={item} local="header_menu" className={`nav__link${ativo(entrada.href) ? " is-active" : ""}`}>
                                {t(entrada.label)}
                            </LinkMenu>
                        </li>
                    );
                })}
            </ul>
        </Nav>
    );
}
