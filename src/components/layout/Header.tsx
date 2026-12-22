"use client";

import styled from "@emotion/styled";
import { HeadsetIcon, ListIcon, ShoppingCartIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import Text from "../ui/Text";
import NavDesktop from "./NavDesktop";
import { trackCta } from "@/utils/cta";
import { LINKS_GRUPO } from "./_data/menuPrincipal";
import SeletorIdioma from "./SeletorIdioma";
import { useIdioma } from "@/i18n/useIdioma";

type HeaderContainerProps = {
    $isSidebarOpen?: boolean;
};

const HeaderContainer = styled("header", {
    shouldForwardProp: (prop) => prop !== "$isSidebarOpen",
})<HeaderContainerProps>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    padding: 12px 24px 32px 24px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 999;
    height: 80px;
    transition: background-color var(--dur-slow) var(--ease-standard);
    background-color: ${(props) => (props.$isSidebarOpen ? "var(--color-bg)" : "transparent")};

    @media (max-width: 768px) {
        height: var(--mobile-header-height);
        padding: 0 var(--container-pad);
        z-index: 1000;
        background-color: var(--color-bg);
        border-bottom: 1px solid var(--color-border);

        &::before, &::after { display: none; }
    }
    
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        backdrop-filter: blur(40px);
        -webkit-backdrop-filter: blur(40px);
        mask-image: linear-gradient(to bottom, rgba(255, 252, 225, 1) 0%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, rgba(255, 252, 225, 1) 0%, transparent 100%);
        pointer-events: none;
        z-index: -1;
        background-color: var(--color-bg);
        transition: opacity var(--dur-slow) var(--ease-standard);
        opacity: ${(props) => (props.$isSidebarOpen ? 0 : 1)};
    }

    /* Só a camada ::before desfoca o fundo: duas camadas com blur(40px) eram refeitas a cada
       quadro da rolagem (custo dobrado). A ::after mantém só a cor com o degradê. */
    &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        mask-image: linear-gradient(to bottom, rgba(255, 252, 225, 1) 0%, transparent 100%);
        -webkit-mask-image: linear-gradient(to bottom, rgba(255, 252, 225, 1) 0%, transparent 100%);
        pointer-events: none;
        z-index: -1;
        background-color: var(--color-bg);
        transition: opacity var(--dur-slow) var(--ease-standard);
        opacity: ${(props) => (props.$isSidebarOpen ? 0 : 1)};
    }

    /* ── Ações da direita: idioma + Loja online ── */
    & .header__acoes {
        display: flex;
        align-items: center;
        gap: 14px;
        flex-shrink: 0;

        /* No celular idioma e loja ficam no menu lateral */
        @media (max-width: 768px) {
            display: none;
        }
    }

    /* "Loja online": link de texto com o carrinho à direita (sem fundo e sem borda),
       fora do padrão geral de botões do globals.css. */
    & .header__loja {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 40px;
        padding: 0 4px;
        color: var(--color-dark);
        font-family: var(--font-body);
        font-size: 17px;
        font-weight: 400;
        letter-spacing: -0.2px;
        text-decoration: none;
        white-space: nowrap;

        & > svg {
            width: 22px;
            height: 22px;
            flex-shrink: 0;
        }

        &:focus-visible {
            outline: 2px solid var(--color-dark);
            outline-offset: 4px;
            border-radius: 4px;
        }
    }

    /* Menu horizontal só no desktop; abaixo disso fica o botão "Menu" + menu lateral */
    & .header__nav { display: none; }

    @media (min-width: 1101px) {
        top: 0;
        height: 72px;
        padding: 0 32px;
        gap: 24px;
        background-color: var(--color-bg);
        border-bottom: 1px solid var(--color-border);

        &::before, &::after { display: none; }

        & .header__menu { display: none; }
        & .header__nav { display: flex; }
        & .header__logo.header__logo img { width: 236px; }
        /* PC de tela estreita: logo um pouco menor para o menu caber */
        @media (max-width: 1259px) { & .header__logo.header__logo img { width: 184px; } }

        /* Com "Fale Conosco" + "Loja online" à direita, o cabeçalho fica mais justo até 1440px */
        @media (max-width: 1439px) {
            gap: 16px;
            & .header__nav .nav__link.nav__link { padding: 0 10px; }
            & .header__acoes { gap: 10px; }
            & .header__loja { font-size: 15px; gap: 8px; }
            & .header__loja > svg { width: 20px; height: 20px; }
        }
        @media (max-width: 1359px) { & .header__logo.header__logo img { width: 184px; } }
        /* Notebook estreito: os dois links ficam só com o ícone (o nome continua para leitor de tela) */
        @media (max-width: 1259px) {
            & .header__loja .header__loja-texto {
                position: absolute; width: 1px; height: 1px; overflow: hidden;
                clip: rect(0 0 0 0); white-space: nowrap;
            }
        }
    }

    & .header__logo {
        display: flex;
        align-items: center;
        
        @media (max-width: 768px) {
            order: -1;
        }

        & img {
            object-fit: contain;
            width: 210px;
            height: auto;
            cursor: pointer;

            @media (max-width: 768px) {
                width: 170px;
            }
        }
    }
`

type MenuButtonProps = {
    $isSidebarOpen?: boolean;
};

const Menu = styled("button", {
    shouldForwardProp: (prop) => prop !== "$isSidebarOpen",
})<MenuButtonProps>`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    border: none;
    background: transparent;
    cursor: pointer;

    @media (max-width: 768px) {
        order: 1;
    }

    &:nth-of-type(2){
        @media (max-width: 768px) {
            display: none;
        }
    }

    & > svg {
        color: var(--color-dark);
        font-size: 20px;
    }

    & > span {
        font-size: 18px;
        font-weight: 500;
        font-family: var(--font-body);
        color: var(--color-dark);
        letter-spacing: -1px;
    }

    /* Só o ícone (hambúrguer / X), sem texto; área de toque de 44px */
    min-width: 44px;
    min-height: 44px;
    padding: 0;

    & .menu__icon {
        position: relative;
        width: 32px;
        height: 32px;
        display: inline-flex;
        align-items: center;
        justify-content: center;

        & > svg {
            position: absolute;
            inset: 0;
            margin: auto;
            width: 32px;
            height: 32px;
            color: var(--color-dark);
            transition:
                opacity var(--dur-normal) var(--ease-standard),
                transform var(--dur-slow) var(--ease-standard);
            will-change: opacity, transform;
        }

        & .icon--bars {
            opacity: ${(props) => (props.$isSidebarOpen ? 0 : 1)};
            transform: ${(props) => (props.$isSidebarOpen ? "rotate(-90deg) scale(0.85)" : "rotate(0deg) scale(1)")};
        }

        & .icon--close {
            opacity: ${(props) => (props.$isSidebarOpen ? 1 : 0)};
            transform: ${(props) => (props.$isSidebarOpen ? "rotate(0deg) scale(1)" : "rotate(90deg) scale(0.85)")};
        }
    }
`

interface HeaderProps {
    onMenuClick?: () => void;
    isSidebarOpen?: boolean;
}

export default function Header({ onMenuClick, isSidebarOpen = false }: HeaderProps) {
    const { t, rota } = useIdioma();
    return <HeaderContainer $isSidebarOpen={isSidebarOpen} role="banner">
        {/* Celular e tablet: botão que abre o menu lateral */}
        <Menu
            className="header__menu"
            onClick={onMenuClick}
            $isSidebarOpen={isSidebarOpen}
            aria-expanded={isSidebarOpen}
            aria-controls="main-navigation"
            aria-label={t(isSidebarOpen ? "Fechar menu de navegação" : "Abrir menu de navegação")}
        >
            <span className="menu__icon" aria-hidden="true">
                <ListIcon className="icon--bars" />
                <XIcon className="icon--close" />
            </span>
        </Menu>

        {/* Logo à esquerda */}
        <a href={rota("/")} aria-label={t("Fast Sistemas Construtivos - Ir para página inicial")} className="header__logo" data-cta="header_logo">
            <img
                src="/logo-fast-sistemas-construtivos-2026.webp"
                width={460}
                height={120}
                alt={t("Logo Fast Sistemas Construtivos")}
                title="Fast Sistemas Construtivos"
                loading="eager"
                decoding="async"
                fetchPriority="high"
            />
        </a>

        {/* Menus/atalhos no meio (desktop) */}
        <NavDesktop className="header__nav" />

        {/* Idioma + botão do e-commerce à direita */}
        <div className="header__acoes">
            <SeletorIdioma />
            <a
                className="header__loja header__contato"
                href={rota("/contato/")}
                title={t("Fale Conosco")}
                data-cta="header_fale_conosco"
                onClick={() => trackCta("header_fale_conosco", rota("/contato/"), "header", "Fale Conosco")}
            >
                <span className="header__loja-texto">{t("Fale Conosco")}</span>
                <HeadsetIcon aria-hidden="true" weight="regular" />
            </a>
            <a
                className="header__loja"
                href={LINKS_GRUPO.lojaOnline}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="header_loja_online"
                aria-label={t("Abrir loja online em nova aba")}
                title={t("Loja online")}
                onClick={() => trackCta("header_loja_online", LINKS_GRUPO.lojaOnline, "header", "Loja online")}
            >
                <span className="header__loja-texto" aria-hidden="true">{t("Loja online")}</span>
                <ShoppingCartIcon aria-hidden="true" weight="regular" />
            </a>
        </div>
    </HeaderContainer>
}
