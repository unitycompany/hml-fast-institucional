"use client";

import styled from "@emotion/styled";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Text from "../ui/Text";

import SIDEBAR_LINKS from "@/app/(site)/_data/SidebarLinks";
import SidebarContent from "./SidebarContent";
import SidebarLink from "./SidebarLink";
import SearchBar from "./SearchBar";
import { openWithUtm } from "../utm/UtmPersist";
import AccessibilitySidebar from "../accessibility/AccessibilitySidebar";
import SeletorIdioma from "./SeletorIdioma";
import { hrefTraduzido } from "./_data/footerLinks";
import { useIdioma } from "@/i18n/useIdioma";

const A11yFooter = styled.div`
    flex-shrink: 0;
    background: var(--color-bg);
    border-top: 1px solid var(--color-border);
    padding: 14px 24px 16px 24px;

    @media (max-width: 768px) {
        padding: 12px 16px 16px 16px;
    }
`;

/* No celular o cabeçalho esconde o seletor de idioma: ele aparece aqui, só até 768px */
const IdiomaCelular = styled.div`
    display: none;

    @media (max-width: 768px) {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        width: 100%;
        flex-shrink: 0;
    }

    & .idioma-celular__rotulo {
        font-weight: 600;
        font-size: 18px;
        color: var(--color-dark);
        font-family: var(--font-display);
        letter-spacing: -0.4px;
        line-height: 1;
    }
`;

const SidebarScrollArea = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    align-items: start;
    align-content: start;
    gap: 32px 24px;
    padding: 24px 24px 32px 24px;
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
    flex: 1;
    min-height: 0;

    @media (min-width: 769px) {
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        padding-bottom: 24px;

        & > * {
            min-width: 0;
        }
    }

    @media (min-width: 1200px) {
        grid-template-columns: repeat(5, 1fr);
    }

    @media (max-width: 768px) {
        display: flex;
        flex-direction: column;
        gap: 16px;
        justify-content: flex-start;
        padding-bottom: 24px;
    }
`;

function useIsMobile(breakpointPx: number) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mediaQueryList = window.matchMedia(`(max-width: ${breakpointPx}px)`);

        const sync = () => setIsMobile(mediaQueryList.matches);
        sync();

        if (typeof mediaQueryList.addEventListener === "function") {
            mediaQueryList.addEventListener("change", sync);
            return () => mediaQueryList.removeEventListener("change", sync);
        }

        mediaQueryList.addListener(sync);
        return () => mediaQueryList.removeListener(sync);
    }, [breakpointPx]);

    return isMobile;
}

const SidebarContainer = styled.aside`
    width: 100%;
    background-color: var(--color-bg);
    border-top: 1px solid var(--color-border);
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    position: fixed;
    z-index: 999;
    top: 60px;
    /* --a11y-zoom: sem isso, A+ e A++ empurram o rodapé do menu, com o botão Acessibilidade, para fora da tela */
    height: calc(100vh / var(--a11y-zoom, 1) - 60px);
    height: calc(100dvh / var(--a11y-zoom, 1) - 60px);

    @media (max-width: 768px) {
        top: var(--mobile-header-height);
        height: calc(100vh / var(--a11y-zoom, 1) - var(--mobile-header-height));
        height: calc(100dvh / var(--a11y-zoom, 1) - var(--mobile-header-height));
        border-top: 0;
    }

    & :is(#sidebar-section-o-grupo-content, #sidebar-section-soluções-content) .sidebar__content-list > button {
        border-left: 0;
    }

    @media (min-width: 769px) {
        max-width: 100%;
    }
`

interface SidebarProps {
    onNavigate?: () => void;
}

/* Menu do celular sem cores de destaque: ícones, item ativo e hover em preto/cinza
   (as cores fortes ficam só nos logos das empresas). */
const COR_NEUTRA = "#191A1A";

export default function Sidebar({ onNavigate }: SidebarProps) {
    const isMobile = useIsMobile(768);
    const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
    const pathname = usePathname();
    const { t, rota } = useIdioma();

    // Verifica se o link está ativo
    const isLinkActive = (href: string) => {
        // Links externos não são ativos
        if (href.startsWith("http")) return false;
        if (!pathname) return false;
        
        // Normaliza os paths removendo trailing slash
        const normalizedPathname = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
        const destino = rota(href).split("#", 1)[0];
        const normalizedHref = destino.endsWith('/') ? destino.slice(0, -1) : destino;
        
        // Match exato
        return normalizedPathname === normalizedHref;
    };

    // Ao virar celular, começa com "O Grupo" aberto. Depois disso o usuário pode fechar tudo
    // (antes este efeito reabria o primeiro grupo sempre que todos ficavam fechados).
    useEffect(() => {
        if (isMobile) setExpandedIndex(0);
    }, [isMobile]);

    return <SidebarContainer data-lenis-prevent id="main-navigation" role="navigation" aria-label={t("Menu principal")}>
        <SidebarScrollArea>
            <SearchBar onNavigate={onNavigate} />
            <IdiomaCelular>
                <span className="idioma-celular__rotulo">Idioma</span>
                <SeletorIdioma />
            </IdiomaCelular>
            {SIDEBAR_LINKS.map((link, i) => {
                // Categorias que NÃO devem ter clique no título (não faz sentido navegar)
                const temPaginaPrincipal = link.items.some(item => item.label === "Saber mais");
                const noTitleClick = !temPaginaPrincipal || ["explore", "novidades"].includes(link.filterKey);
                
                // Pega o primeiro item que é "Saber mais" para navegar ao clicar no título
                const mainPageHref = link.items.find(item => item.label === "Saber mais")?.href ?? `/${link.filterKey}`;
                
                return (
                <SidebarContent key={i}
                    title={link.title}
                    collapsible={isMobile}
                    expanded={!isMobile || expandedIndex === i}
                    onToggle={() => {
                        if (!isMobile) return;
                        setExpandedIndex((current) => (current === i ? null : i));
                    }}
                    onTitleClick={noTitleClick ? undefined : () => window.open(rota(mainPageHref), '_self')}
                >
                    {link.items.map((sublink, j) => (
                        <SidebarLink 
                            key={j}
                            icon={sublink.icon}
                            iconeEmBloco={"iconeEmBloco" in sublink ? Boolean(sublink.iconeEmBloco) : false}
                            title={sublink.label}
                            colorKey={COR_NEUTRA}
                            onClick={() => {
                                const isExternal = /^https?:\/\/|^mailto:|^tel:/.test(sublink.href);
                                if (!isExternal) onNavigate?.();
                                openWithUtm(hrefTraduzido(sublink.href, t, rota), isExternal ? '_blank' : '_self');
                            }}
                            description={sublink.description ?? ""}
                            isActive={isLinkActive(sublink.href)}
                        />
                    ))}
                </SidebarContent>
            )})}
        </SidebarScrollArea>
        <A11yFooter>
            <AccessibilitySidebar />
        </A11yFooter>
    </SidebarContainer>
}
