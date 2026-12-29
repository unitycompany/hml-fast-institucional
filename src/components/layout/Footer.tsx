"use client";

import styled from "@emotion/styled";
import {
    FaFacebook,
    FaInstagram,
    FaYoutube,
    FaLinkedin
} from "react-icons/fa6";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Text from "../ui/Text";
import Input from "../forms/Input";
import { EnvelopeIcon, EnvelopeSimpleIcon, PaperPlaneTiltIcon, StarFourIcon, TrophyIcon } from "@phosphor-icons/react/dist/ssr";
import Button from "../ui/Button";
import ExportedImage from "next-image-export-optimizer";
import Icon from "../icons/Icon";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon, XCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { buildFormPayload, destinoDoCodigo, entregar, postarNoCodigo } from "@/utils/webhook";
import { AvisoDoFormulario, CamposDoFormulario } from "@/components/forms/CampoDoFormulario";
import { useFormulario } from "@/components/ConteudoCms";
import { novoEnvio, respostaOk, respostasExtras } from "@/content/formularios";
import { trackNewsletterSignup } from "@/utils/cta";

import { FOOTER_MENUS, FOOTER_POLITICAS, FOOTER_SOCIAL_LINKS, hrefTraduzido } from "./_data/footerLinks";
import { useIdioma } from "@/i18n/useIdioma";

import Logo from "../../../public/logo-fast-sistemas-construtivos-2026.webp";
import Franshising from "../../../public/franchising/fachada-de-uma-franquia-da-fast-sistemas-construtivos.webp";
import LogoWhite from "../../../public/icon-fast-sistemas-construtivos-white.svg";

const FooterContainer = styled.footer`

    /* FAST_FOOTER_HOVER_V6 */

    &&&&&&&& .navegation__routes .navegation__menu-link {
        filter: none !important;
        --link-color: #606060 !important;
    }

    &&&&&&&& .navegation__routes .navegation__menu-link > a {
        color: #606060 !important;
        transition: color 180ms ease;
    }

    &&&&&&&& .navegation__routes .navegation__menu-link svg {
        color: #606060 !important;
        fill: currentColor !important;
        filter: grayscale(1) !important;
    }

    &&&&&&&& .navegation__routes .navegation__menu-link:hover,
    &&&&&&&& .navegation__routes .navegation__menu-link:focus-within {
        --link-color: var(--footer-accent) !important;
        filter: none !important;
    }

    &&&&&&&& .navegation__routes .navegation__menu-link:hover > a,
    &&&&&&&& .navegation__routes .navegation__menu-link:focus-within > a {
        color: var(--footer-accent) !important;
        text-decoration: underline;
        text-decoration-thickness: 3px;
        text-underline-offset: 4px;
    }

    &&&&&&&& .navegation__routes .navegation__menu-link:hover svg,
    &&&&&&&& .navegation__routes .navegation__menu-link:focus-within svg {
        color: var(--footer-accent) !important;
        fill: currentColor !important;
        filter: none !important;
    }

    &&&&&&&& .navegation__routes .navegation__menu-link svg * {
        filter: none !important;
    }


    /* FAST_MONOCHROME_V5 */

    &&&&&& .navegation__routes .navegation__menu-link {
        --link-color: #606060 !important;
        filter: grayscale(1) !important;
    }

    &&&&&& .navegation__routes .navegation__menu-link > a {
        color: #606060 !important;
        background: transparent !important;
        text-align: left !important;
        justify-content: flex-start !important;
        gap: 10px !important;
    }

    &&&&&& .navegation__routes .navegation__menu-link svg {
        color: #606060 !important;
        filter: grayscale(1) !important;
        flex-shrink: 0;
    }

    &&&&&& .navegation__routes .navegation__menu-link:hover > a,
    &&&&&& .navegation__routes .navegation__menu-link.is-active > a {
        color: #303030 !important;
        text-decoration: none;
    }

    &&&&&& .navegation__routes .navegation__menu-link svg * {
        filter: grayscale(1) !important;
    }

    /* Evita sobreposicao das politicas pelo WhatsApp */

    @media (min-width: 769px) {
        &&&& > div:has(> .policies__copyright) {
            padding-right: 96px !important;
        }
    }

    @media (max-width: 768px) {
        &&&& > div:has(> .policies__copyright) {
            padding-bottom: 80px !important;
        }
    }


    /* FAST_FOOTER_ICON_STANDARD_V4 */

    &&& .navegation__menu-link > a {
        color: #5F6368 !important;
    }

    &&& .navegation__menu-link > a > svg,
    &&& .navegation__menu-link > a svg,
    &&& .navegation__menu-link > a [class*="icon"],
    &&& .navegation__menu-link > a span > svg {
        color: #5F6368 !important;
        fill: #5F6368 !important;
        stroke: currentColor !important;
    }

    &&& .navegation__menu-link.is-active > a,
    &&& .navegation__menu-link > a:hover,
    &&& .navegation__menu-link > a:focus-visible {
        color: var(--footer-accent) !important;
        text-decoration: none;
    }

    &&& .navegation__menu-link.is-active > a > svg,
    &&& .navegation__menu-link.is-active > a svg,
    &&& .navegation__menu-link > a:hover > svg,
    &&& .navegation__menu-link > a:hover svg,
    &&& .navegation__menu-link > a:focus-visible > svg,
    &&& .navegation__menu-link > a:focus-visible svg,
    &&& .navegation__menu-link > a:hover span > svg,
    &&& .navegation__menu-link > a:focus-visible span > svg {
        color: var(--footer-accent) !important;
        fill: var(--footer-accent) !important;
        stroke: currentColor !important;
    }

    &&& .navegation__menu-link > a {
        gap: 10px !important;
        align-items: flex-start !important;
    }

    &&& .navegation__menu-link > a > svg,
    &&& .navegation__menu-link > a svg {
        flex-shrink: 0;
        margin-top: 2px;
    }


    /* FAST_SOCIAL_BRANDS_V3 */

    &&& .navegation__socials {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 10px;
    }

    &&& .navegation__socials .navegation__social-item {
        width: 42px;
        height: 42px;
        border-radius: 9px;
        background: var(--color-bg);
        border: 1px solid var(--color-border);
        transition: transform 180ms ease,
                    border-color 180ms ease,
                    box-shadow 180ms ease;
    }

    &&& .navegation__socials .navegation__social-item:hover {
        transform: translateY(-3px);
        background: var(--color-bg);
        border-color: var(--footer-accent);
        box-shadow: 0 4px 12px rgba(0,0,0,.08);
    }

    &&& .fast-social-brand {
        width: 24px;
        height: 24px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    &&& .fast-social-brand svg {
        width: 24px;
        height: 24px;
        fill: currentColor !important;
        color: inherit !important;
    }

    &&& .fast-social-brand[data-brand="facebook"] {
        color: #0866FF;
    }

    &&& .fast-social-brand[data-brand="instagram"] {
        background: radial-gradient(
            circle at 30% 100%,
            #FFD600 0%,
            #FF7A00 25%,
            #FF0169 50%,
            #D300C5 75%,
            #7638FA 100%
        );
        color: #FFFFFF;
        border-radius: 6px;
    }

    &&& .fast-social-brand[data-brand="instagram"] svg {
        width: 19px;
        height: 19px;
    }

    &&& .fast-social-brand[data-brand="youtube"] {
        color: #FF0000;
    }

    &&& .fast-social-brand[data-brand="linkedin"] {
        color: #0A66C2;
    }


    /* FAST_FOOTER_ALIGNMENT_V2 */

    &&& .navegation__routes {
        align-items: start !important;
    }

    &&& .navegation__routes .navegation__menu {
        align-items: flex-start !important;
        justify-content: flex-start !important;
        text-align: left !important;
        gap: 0 !important;
    }

    &&& .navegation__routes .navegation__menu-title {
        width: 100%;
        text-align: left !important;
        line-height: 26px;
        margin: 0 0 20px !important;
    }

    &&& .navegation__routes .navegation__menu-list {
        width: 100%;
        align-items: stretch !important;
        justify-items: stretch !important;
        gap: 8px 16px !important;
        grid-auto-rows: minmax(32px, auto);
        margin: 0;
        padding: 0;
    }

    &&& .navegation__routes .navegation__menu-list .navegation__menu-link {
        display: flex !important;
        width: 100% !important;
        min-height: 32px;
        align-items: flex-start !important;
        justify-content: flex-start !important;
        text-align: left !important;
        margin: 0 !important;
        padding: 0 !important;
    }

    &&& .navegation__routes .navegation__menu-link > a {
        display: flex !important;
        width: 100% !important;
        justify-content: flex-start !important;
        align-items: flex-start !important;
        text-align: left !important;
        gap: 10px !important;
        line-height: 22px !important;
        padding: 5px 0 !important;
        margin: 0 !important;
    }

    &&& .navegation__routes .navegation__menu-link > a svg {
        width: 18px !important;
        height: 18px !important;
        min-width: 18px;
        flex-shrink: 0;
        margin: 2px 0 0 !important;
    }


    /* FAST_FOOTER_PREMIUM_V1 */

    && {
        --footer-accent: var(--color-dark);
        --footer-border: color-mix(
            in srgb, var(--color-fg) 14%, transparent
        );

        padding-top: 24px;

        & > .line {
            max-width: 1440px;
            background: var(--footer-border);
            opacity: 1;
        }

        /* NEWSLETTER */

        & > div:has(> .newsletter__wrapper) {
            box-sizing: border-box;
            max-width: 1440px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 32px;
            padding: 28px 32px;
            margin: 0 0 32px;
            background: color-mix(
                in srgb, var(--color-fg) 4%, var(--color-bg)
            );
            border: 1px solid var(--footer-border);
            border-radius: 14px;
        }

        & .newsletter__title {
            font-size: 28px;
            font-weight: 700;
            letter-spacing: -0.9px;
            line-height: 1.25;
        }

        & .newsletter__description {
            font-size: 15px;
            line-height: 1.6;
            margin-top: 4px;
        }

        & .newsletter__form {
            gap: 12px;
            min-width: 0;
        }

        & .newsletter__button {
            --btn-color: var(--footer-accent);
            --btn-on: #FFFFFF;
            min-height: 46px;
            padding-inline: 24px;
            border-radius: 8px;
            font-weight: 600;
            white-space: nowrap;
        }

        /* CONTEUDO PRINCIPAL */

        & > aside:has(> .navegation__company) {
            display: grid;
            grid-template-columns: minmax(200px, 1fr) minmax(0, 3fr);
            align-items: start;
            gap: 48px;
            max-width: 1440px;
            margin: 40px 0 44px;
        }

        & .navegation__company {
            width: 100%;
            min-width: 0;
            gap: 18px;
        }

        & .navegation__company .navegation__image {
            width: 210px;
            max-width: 100%;
            height: auto;
        }

        & .navegation__slogan {
            font-size: 14px;
            line-height: 1.7;
            color: var(--color-muted);
            max-width: 280px;
        }

        & .navegation__socials {
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-start;
            padding: 0;
            margin: 0;
            gap: 10px;
        }

        & .navegation__socials .navegation__social-item {
            width: 38px;
            height: 38px;
            border-radius: 8px;
            border: 1px solid var(--footer-border);
        }

        & .navegation__routes {
            display: grid;
            grid-template-columns:
                minmax(0, 1fr)
                minmax(0, 2fr)
                minmax(0, 1fr);
            width: 100%;
            height: auto;
            align-items: start;
            gap: 36px;
            min-width: 0;
        }

        & .navegation__routes .navegation__menu {
            width: 100%;
            min-width: 0;
            gap: 8px;
        }

        & .navegation__menu-title {
            font-size: 18px;
            font-weight: 700;
            letter-spacing: -0.4px;
            color: var(--color-fg);
            margin-bottom: 14px;
        }

        & .navegation__menu-list {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 9px;
            width: 100%;
        }

        /* ECOSSISTEMA EM DUAS COLUNAS */

        & .navegation__menu:has([id$="ecossistema"])
            .navegation__menu-list,
        & .navegation__menu:nth-child(2):nth-last-child(2)
            .navegation__menu-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            align-items: start;
            gap: 10px 16px;
        }

        & .navegation__menu-list .navegation__menu-link {
            width: 100%;
            min-width: 0;
            justify-content: flex-start;
        }

        & .navegation__menu-link > a {
            display: flex;
            justify-content: flex-start;
            align-items: flex-start;
            width: 100%;
            gap: 9px;
            font-size: 14px;
            font-weight: 500;
            line-height: 1.55;
            color: var(--color-muted);
            overflow-wrap: anywhere;
            text-align: left;
            padding: 3px 0;
            transition: color 180ms ease;
        }

        & .navegation__menu-link > a svg {
            flex-shrink: 0;
            width: 16px;
            height: 16px;
            margin-top: 3px;
            color: var(--color-muted) !important;
            transition: color 180ms ease;
        }

        & .navegation__menu-link.is-active > a {
            background: transparent;
            color: var(--footer-accent);
            font-weight: 600;
        }

        & .navegation__menu-link > a:hover,
        & .navegation__menu-link > a:focus-visible {
            color: var(--footer-accent);
            gap: 9px;
            text-decoration: underline;
            text-underline-offset: 4px;
        }

        & .navegation__menu-link > a:hover svg,
        & .navegation__menu-link.is-active > a svg {
            color: var(--footer-accent) !important;
        }

        & a:focus-visible,
        & button:focus-visible {
            outline: 2px solid var(--footer-accent);
            outline-offset: 4px;
        }

        /* POLITICAS E COPYRIGHT */

        & > div:has(> .policies__copyright) {
            max-width: 1440px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 16px 24px;
            padding: 24px 0;
        }

        & .policies__copyright,
        & .policies__terms {
            font-size: 12px;
            line-height: 1.6;
            color: var(--color-muted);
        }

        & > div:has(> .policies__copyright) a {
            font-size: 12px;
            color: var(--color-muted);
        }

        & .policies__links a:hover,
        & .policies__links a:focus-visible {
            color: var(--footer-accent);
            text-decoration: underline;
            text-decoration-thickness: 3px;
            text-underline-offset: 4px;
        }

        /* TABLET */

        @media (max-width: 1200px) {
            & > aside:has(> .navegation__company) {
                grid-template-columns: minmax(0, 1fr);
                gap: 32px;
            }

            & .navegation__routes {
                gap: 24px;
            }
        }

        /* CELULAR */

        @media (max-width: 768px) {
            & > div:has(> .newsletter__wrapper) {
                flex-direction: column;
                align-items: stretch;
                padding: 22px 20px;
                gap: 20px;
            }

            & .newsletter__title {
                font-size: 24px;
            }

            & .newsletter__form {
                width: 100%;
                justify-content: flex-start;
            }

            & > aside:has(> .navegation__company) {
                gap: 28px;
                margin: 28px 0;
            }

            & .navegation__company {
                padding-bottom: 24px;
                border-bottom: 1px solid var(--footer-border);
            }

            & .navegation__routes {
                grid-template-columns: minmax(0, 1fr);
                gap: 28px;
            }

            & .navegation__routes .navegation__menu {
                padding-bottom: 24px;
                border-bottom: 1px solid var(--footer-border);
            }

            & .navegation__menu-title {
                font-size: 17px;
                margin-bottom: 8px;
            }

            & > div:has(> .policies__copyright) {
                align-items: flex-start;
                padding: 20px 0;
            }
        }

        /* celular: "Enviar" ao lado do campo de e-mail, na mesma linha */
        @media (max-width: 480px) {
            & .newsletter__form {
                flex-direction: row;
                align-items: stretch;
                gap: 8px;
            }

            & .newsletter__form > :first-child {
                flex: 1 1 auto;
                min-width: 0;
                width: auto;
            }

            & .newsletter__button.newsletter__button {
                flex: none;
                width: auto;
                align-self: stretch;
                padding-inline: 18px;
            }
        }
    }

    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    & .line {
        width: 100%;
        height: 1px;
        background-color: var(--color-dark);
        opacity: 0.2;
    }
`

const Franchising = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    background-color: var(--color-dark);
    padding: 4px; 
    border-radius: 22px;

    @media (max-width: 768px) {
        flex-direction: column;
        padding: 6px;
        border-radius: 32px;
    }

    & .franchising__image {
        border-radius: 20px 0 0 20px;
        width: 50%;
        height: auto;
        position: relative;
        z-index: 1;
        border-right: 2px solid var(--color-bg);

        @media (max-width: 768px) {
            width: 100%;
            height: 50%;
            border-radius: 26px 26px 0 0;
            border-right: none;
            border-bottom: 2px solid var(--color-bg);
        }
    }

    & .franchising__absolute-logo {
        width: 82px;
        height: 82px;
        border-radius: 50%;
        background-color: var(--color-dark);
        border: 2px solid var(--color-bg);
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 2;

        @media (max-width: 768px) {
            top: 36%;
            width: 62px;
            height: 62px;
        }

        & > img {
            width: 48px;
            height: auto;

            @media (max-width: 768px) {
                width: 36px;
            }
        }
    }

    & .franchising__container {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 22px;
        width: 50%;
        padding: 24px 48px 24px 62px;

        @media (max-width: 768px) {
            width: 100%;
            height: 50%;
            padding: 48px 16px 16px 16px;
        }

        & .franchising__badge {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;

            @media (max-width: 768px) {
                gap: 16px;
            }

            & .franchising__icon {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 32px;
                height: 32px;
                border-radius: 10px;
                background-color: #ffffff10;
                border: 1px solid #ffffff20;

                @media (max-width: 768px) {
                    width: 36px;
                    height: 36px;
                }

                & > svg {
                    width: 18px;
                    height: 18px;
                    color: #ffffff;
                    fill: #ffffff;

                    @media (max-width: 768px) {
                        width: 16px;
                        height: 16px;
                    }
                }
            }

            & .franchising__badge-text {
                font-size: 14px;
                font-weight: 200;
                font-family: var(--font-body);
                color: var(--color-muted-white);

                @media (max-width: 768px) {
                    font-size: 12px;
                }

                & > strong {
                    color: var(--color-surface);
                    font-weight: 400;
                }
            }
        }

        & .franchising__content {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            gap: 16px;

            & .franchising__title {
                color: var(--color-surface);
                font-size: 26px;
                font-family: var(--font-body);
                letter-spacing: -1px;
                font-weight: 500;
                line-height: 1.2;

                @media (max-width: 768px) {
                    font-size: 22px;
                }
            }

            & .franchising__description {
                color: var(--color-muted-white);
                font-size: 16px;
                font-family: var(--font-display);
                font-weight: 400;
            }

            & .franchising__button {
                --btn-color: var(--color-surface);
                --btn-on: var(--color-dark);
                font-weight: 500;
                margin-top: 8px;
            }
        }
    }
`

/* Newsletter em faixa: fundo cinza-claro, símbolos Fast grandes e apagados nas laterais, rótulo
   "Newsletter Fast", título em preto e campo de e-mail com o botão colado à direita. */
const NewsletterFaixa = styled.section`
    position: relative;
    /* de uma borda à outra da tela e descendo até encostar na linha divisória */
    width: 100vw;
    max-width: none;
    flex: none;
    align-self: center;
    margin: 32px calc(50% - 50vw) 0;
    padding: 30px 24px 34px;
    background: #ECECEC;
    overflow: hidden;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;

    /* símbolos e diagonais decorativos nas laterais */
    & .nl-deco {
        position: absolute;
        top: 50%;
        width: 300px;
        height: 300px;
        transform: translateY(-50%);
        z-index: -1;
        pointer-events: none;
        opacity: 0.09;
        filter: grayscale(1) brightness(0.6);
    }
    & .nl-deco--esq { left: -70px; }
    & .nl-deco--dir { right: -70px; }

    & .nl-linha {
        position: absolute;
        top: -20%;
        width: 1.5px;
        height: 140%;
        background: rgba(255, 255, 255, 0.9);
        z-index: -1;
        pointer-events: none;
    }
    & .nl-linha--e1 { left: 250px; transform: rotate(-35deg); }
    & .nl-linha--e2 { left: 268px; transform: rotate(35deg); }
    & .nl-linha--d1 { right: 250px; transform: rotate(35deg); }
    & .nl-linha--d2 { right: 268px; transform: rotate(-35deg); }

    & .nl-rotulo {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: #3C3C3B;

        & img { width: 20px; height: 20px; }
    }

    & .nl-titulo {
        margin: 0;
        font-family: var(--font-display);
        font-size: clamp(24px, 2.6vw, 32px);
        font-weight: 700;
        letter-spacing: -0.6px;
        line-height: 1.15;
        color: #191A1A;
    }

    & .nl-form {
        display: flex;
        align-items: stretch;
        width: min(420px, 100%);
        margin-top: 6px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
    }

    & .nl-campo {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 16px;
        min-height: 46px;
        background: #FFFFFF;
        border: 1px solid transparent;
        border-right: none;
        border-radius: 4px 0 0 4px;
        transition: border-color 160ms ease;

        &:focus-within { border-color: #191A1A; }

        & svg { width: 18px; height: 18px; flex: none; color: #191A1A; }

        & input {
            flex: 1;
            min-width: 0;
            border: none;
            outline: none;
            background: transparent;
            font-family: var(--font-body);
            font-size: 15px;
            color: #191A1A;

            &::placeholder { color: #6B6B6B; }
        }
    }

    & .nl-botao {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 0 22px;
        min-height: 46px;
        border: none;
        cursor: pointer;
        color: #FFFFFF;
        font-family: var(--font-body);
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        white-space: nowrap;
        background:
            linear-gradient(115deg, transparent 0 68%, #4A4A49 68% 76%, #575756 76%),
            #3C3C3B;
        clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
        transition: filter 160ms ease;

        &:hover { filter: brightness(1.15); }
        &:focus-visible { outline: 2px solid #191A1A; outline-offset: 2px; }

        & svg { width: 18px; height: 18px; flex: none; }
    }

    /* celular/tablet: pedaços do símbolo só nos cantos (em cima à esquerda e embaixo à direita) */
    @media (max-width: 900px) {
        & .nl-linha { display: none; }
        & .nl-deco {
            width: 140px;
            height: 140px;
            transform: none;
        }
        & .nl-deco--esq { top: -62px; left: -62px; }
        & .nl-deco--dir { top: auto; bottom: -62px; right: -62px; }

        /* título em duas linhas equilibradas ("Receba as ofertas / da Fast por e-mail") */
        & .nl-titulo { max-width: 280px; font-size: 26px; text-wrap: balance; }
    }

    @media (max-width: 480px) {
        padding: 26px 16px 28px;

        /* celular: campo em cima e botão embaixo, os dois na largura toda */
        & .nl-form { flex-direction: column; gap: 8px; box-shadow: none; }
        & .nl-campo {
            padding: 0 14px;
            min-height: 48px;
            border-right: 1px solid transparent;
            border-radius: 4px;
        }
        & .nl-botao { justify-content: center; min-height: 48px; }
    }
`

const Newsletter = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row;
    width: 100%;
    gap: 48px;
    margin: 32px 0;

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 16px;
    }

    & .newsletter__wrapper {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 2px;

        @media (max-width: 768px) {
            width: 100%;
        }

        & .newsletter__title {
            font-size: 32px;
            font-family: var(--font-body);
            letter-spacing: -2px;
            color: var(--color-fg);
            font-weight: 600;

            @media (max-width: 768px) {
                font-size: 24px;
                letter-spacing: -1px;
            }
        }

        & .newsletter__description {
            font-size: 16px;
            font-family: var(--font-display);
            color: var(--color-muted);
            line-height: 1.2;

            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }

    & .newsletter__form {
        width: 50%;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;

        @media (max-width: 768px) {
            width: 100%;
            justify-content: flex-start;
        }

        & .newsletter__button {
            --btn-color: var(--color-dark);
            --btn-on: var(--color-gray-surface);
        }
    }
`

const Navegation = styled.aside`
    display: flex;
    justify-content: center;
    flex-direction: row;
    align-items: flex-start;
    gap: 12px;
    width: 100%;
    margin: 32px 0;

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 32px;
    }

    & .navegation__company {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 12px;
        width: 30%;

        @media (max-width: 768px) {
            width: 100%;
            gap: 16px;
        }

        & .navegation__image {
            width: 180px;
            height: auto;
        }

        & .navegation__slogan {
            font-size: 16px;
            font-family: var(--font-body);
            color: var(--color-fg);
        }

        & .navegation__socials {
            display: flex;
            flex-direction: row;
            list-style: none;
            gap: 8px;
            align-items: center;
            justify-content: center;

            & .navegation__social-item {
                border: 1px solid var(--color-fg);
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: var(--radius-all);
                transition: all 0.1s ease-out;

                &:hover {
                    background-color: var(--color-bg);
                    border-color: var(--footer-accent);
                    
                    & > a > svg {
                        color: var(--color-bg);
                        fill: var(--color-bg);
                    }
                }

                & > a {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    height: 100%;
                    padding: 6px;

                    & > svg {
                        width: 18px;
                        height: 18px;
                        color: var(--color-fg);
                        fill: var(--color-fg);
                        transition: all 0.1s ease-out;
                    }
                }
            }
        }
    }

    & .navegation__routes {
        width: 70%;
        height: 100%;
        display: flex;
        flex-wrap: wrap;
        gap: 32px 16px;

        @media (max-width: 768px) {
            width: 100%;
            gap: 32px;
        }

        & .navegation__menu {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
            gap: 4px;
            width: calc(33.333% - 16px);

            @media (max-width: 768px) {
                width: calc(50% - 16px);
            }

            /* Ecossistema: lista maior, em duas colunas no desktop */
            &.navegation__menu--ecossistema {
                @media (min-width: 769px) {
                    & .navegation__menu-list {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        column-gap: 16px;
                    }
                }

                & .navegation__menu-link,
                & .navegation__menu-link > a,
                & .navegation__menu-link > .navegation__menu-texto {
                    justify-content: flex-start;
                    text-align: left;
                }

                & .navegation__menu-link svg {
                    flex-shrink: 0;
                }

                @media (max-width: 768px) {
                    width: 100%;
                    order: 3;
                }
            }
            
            & .navegation__menu-title {
                font-size: 18px;
                font-weight: 700;
                font-family: var(--font-alt);
                letter-spacing: -0.6px;
                margin-bottom: 12px;

                @media (max-width: 768px) {
                    font-size: 16px;
                    margin-bottom: 8px;
                }
            }

            & .navegation__menu-list {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 4px;
                width: 100%;
                list-style: none;
                padding: 0;
                margin: 0;
            }

            & .navegation__menu-link {
                display: flex;
                align-items: center;
                justify-content: center;

                &.is-active > a {
                    color: var(--link-color, var(--color-dark));
                    font-weight: 500;
                    background: var(--link-color, var(--color-dark))10;

                    & > svg {
                        color: var(--link-color, var(--color-dark));
                        fill: var(--link-color, var(--color-dark));
                    }
                }

                & > a, & > .navegation__menu-texto {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    font-size: 16px;
                    font-weight: 500;
                    font-family: var(--font-display);
                    transition: all 0.1s ease;
                    width: 100%;
                    color: var(--color-muted);

                    @media (max-width: 768px) {
                        font-size: 14px;
                    }

                    &:hover {
                        gap: 10px;
                        color: var(--link-color, var(--color-dark));

                        & > svg {
                            color: var(--link-color, var(--color-dark));
                            fill: var(--link-color, var(--color-dark));
                        }
                    }

                    & > svg {
                        width: 18px;
                        height: 18px;
                        transition: all 0.1s ease;

                        @media (max-width: 768px) {
                            width: 16px;
                            height: 16px;
                        }
                    }
                }
            }
        }
    }
`

const Policies = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 0;

    @media (max-width: 768px) {
        flex-direction: column;
        justify-content: flex-start;
        gap: 16px;
    }

    & .policies__copyright {
        font-size: 14px;
        font-family: var(--font-alt);
        color: var(--color-lg);
    }

    & .policies__links {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 18px;
        list-style: none;
        margin: 0;
        padding: 0;
        font-size: 14px;
        font-family: var(--font-alt);

        & a {
            color: var(--color-dark);
            font-weight: 500;
            text-decoration: none;
        }
    }

    & .policies__terms {
        font-size: 14px;
        font-family: var(--font-alt);
        color: var(--color-lg);

        & > a {
            color: var(--color-dark);
            font-weight: 600;
            text-decoration: underline;

            &:hover {
                color: var(--color-link);
            }
        }
    }
`

const NewsletterBackdrop = styled.div`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    z-index: 2000;
`

const NewsletterModal = styled.div`
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: min(560px, calc(100vw - 32px));
    background: var(--color-bg);
    border: 6px solid var(--color-gray-surface);
    border-radius: 24px;
    box-shadow: var(--shadow-md);
    z-index: 2001;
    padding: 24px;
    max-height: calc(100dvh - 24px);
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;

    & .modal__campos { width: 100%; display: flex; flex-direction: column; gap: 12px; }
    & .modal__legenda { font: 600 12px/1.2 var(--font-body); color: #191A1A; }
    & .modal__input { width: 100%; }

    & .modal__step {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
    }

    & .modal__step--center {
        align-items: center;
        text-align: center;
    }

    & .modal__title {
        font-size: 24px;
        font-weight: 400;
        letter-spacing: -0.5px;
        line-height: 1.15;
        color: var(--color-dark);

        @media (max-width: 768px) {
            font-size: 22px;
        }
    }

    & .modal__text {
        font-size: 14px;
        line-height: 1.35;
        color: var(--color-muted);
        font-family: var(--font-alt);

        @media (max-width: 768px) {
            font-size: 14px;
        }

        & a {
            color: var(--color-dark);
            font-weight: 500;
            text-decoration: underline;

            &:hover {
                color: var(--color-link);
            }
        }
    }

    & .modal__actions {
        display: flex;
        gap: 10px;
        justify-content: flex-start;
        flex-wrap: wrap;
        margin-top: 12px;

        & > button {
            @media (max-width: 768px) {
                font-size: 16px;
            }
        }
    }
`

const NewsletterConfirmButton = styled(Button)`
    --btn-color: var(--color-dark);
    --btn-on: var(--color-bg);
`

const NewsletterCancelButton = styled(Button)`
    --btn-color: var(--color-dark);
    --btn-on: var(--color-bg);
`

const NewsletterFeedback = styled.div`
    width: 100%;
    min-height: 168px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    text-align: center;

    & .feedback__icon {
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--color-dark);

        & svg {
            width: 28px;
            height: 28px;
        }
    }

    & .feedback__spinner {
        width: 18px;
        height: 18px;
        border-radius: 999px;
        border: 2px solid var(--color-gray-surface);
        border-top-color: var(--color-dark);
        animation: spin 0.9s linear infinite;
    }

    & .feedback__text {
        font-size: 14px;
        line-height: 1.25;
        font-family: var(--font-alt);
        color: var(--color-muted);
    }

    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }

    @media (prefers-reduced-motion: reduce) {
        & .feedback__spinner {
            animation: none;
        }
    }
`

type NewsletterModalState = "consent" | "loading" | "success" | "error";

export default function Footer() {
    const pathname = usePathname();
    const { t, rota, idioma } = useIdioma();
    const hrefLangPt = idioma === "es" ? "pt-BR" : undefined;
    // o e-mail fica na faixa; os campos criados no CMS aparecem na janela de confirmação
    const newsletter = useFormulario("newsletter", t);
    const [campoEmail, ...camposNovos] = newsletter.campos;
    const [newsletterValores, setNewsletterValores] = useState<Record<string, string>>({});
    const [newsletterTentou, setNewsletterTentou] = useState(false);
    const newsletterEnvio = useRef({ de: "", id: "" });
    const [newsletterEmail, setNewsletterEmail] = useState("");
    const [isNewsletterConsentOpen, setIsNewsletterConsentOpen] = useState(false);
    const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
    const [newsletterModalState, setNewsletterModalState] = useState<NewsletterModalState>("consent");
    const [newsletterError, setNewsletterError] = useState<string | null>(null);

    // Verifica se o link está ativo
    const isLinkActive = (href: string) => {
        // Links externos não são ativos
        if (href.startsWith("http")) return false;
        if (!pathname) return false;
        
        // Normaliza os paths removendo trailing slash
        const normalizedPathname = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
        const destino = rota(href);
        const normalizedHref = destino.endsWith('/') ? destino.slice(0, -1) : destino;
        
        // Match exato
        return normalizedPathname === normalizedHref;
    };

    const NEWSLETTER_LOADING_MIN_MS = 2000;
    const NEWSLETTER_SUCCESS_VISIBLE_MS = 2000;

    const canSubmitNewsletter = useMemo(() => newsletterEmail.trim().length > 0, [newsletterEmail]);

    useEffect(() => {
        if (!isNewsletterConsentOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && newsletterModalState !== "loading") setIsNewsletterConsentOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isNewsletterConsentOpen, newsletterModalState]);

    useEffect(() => {
        if (!isNewsletterConsentOpen) return;
        setNewsletterModalState("consent");
        setNewsletterError(null);
        setNewsletterTentou(false);
    }, [isNewsletterConsentOpen]);

    useEffect(() => {
        if (!newsletterSubmitted) return;
        const t = window.setTimeout(() => setNewsletterSubmitted(false), 4500);
        return () => window.clearTimeout(t);
    }, [newsletterSubmitted]);

    const submitNewsletter = async (email: string) => {
        newsletterEnvio.current = novoEnvio(newsletterEnvio.current, [email.trim(), newsletterValores]);
        const payload = buildFormPayload({
            formTag: "NEWSLETTER",
            formName: "Newsletter",
            name: "",
            email: email.trim(),
            phone: "",
            extra: { submission_id: newsletterEnvio.current.id, campos_extras: respostasExtras(camposNovos, newsletterValores, idioma) },
        });

        try {
            await entregar(newsletter.urlCms, [payload], () =>
                postarNoCodigo(destinoDoCodigo("https://n8n.unitycompany.com.br/webhook/piperun/newsletter"), [payload]));
        } catch {
            throw new Error(t("Não foi possível registrar sua inscrição. Tente novamente em alguns instantes."));
        }
        trackNewsletterSignup();
    };

    return <FooterContainer role="contentinfo">
        {/* <Franchising>
            <ExportedImage 
                className="franchising__image" 
                src={Franshising} 
                alt="Fachada de uma franquia da Fast Sistemas Construtivos" 
                title="Franquia Fast Sistemas Construtivos"
                width={500} 
                height={500} 
                loading="lazy"
            />
            <div className="franchising__absolute-logo" aria-hidden="true">
                <ExportedImage 
                    src={LogoWhite} 
                    alt="" 
                    title="Fast"
                    width={80} 
                    height={80} 
                    loading="lazy"
                    decoding="async"
                />
            </div>
            <article className="franchising__container">
                <div className="franchising__badge">
                    <div className="franchising__icon" aria-hidden="true">
                        <TrophyIcon />
                    </div>
                    <Text as="span" className="franchising__badge-text">
                        Expandindo o <strong>Mercado com Inovação.</strong> Sua oportunidade de Investir!
                    </Text>
                </div>
                <div className="franchising__content">
                    <Text as="h2" className="franchising__title">
                        Somos a 1° Franqueadora de Drywall e Steel Frame do Brasil associada à ABF
                    </Text>
                    <Text as="p" className="franchising__description">
                        Com equipe altamente qualificada e mais de 26 anos de experiência, a Fast desenvolveu uma metodologia de trabalho de sucesso.
                    </Text>
                    <Button className="franchising__button" variant="solid" aria-label="Saiba mais sobre ser um franqueado Fast">
                        Ser franqueado
                    </Button>
                </div>
            </article>
        </Franchising> */}
        <NewsletterFaixa aria-labelledby="newsletter-heading">
            <img className="nl-deco nl-deco--esq" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" />
            <img className="nl-deco nl-deco--dir" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" />
            <span className="nl-linha nl-linha--e1" aria-hidden="true" />
            <span className="nl-linha nl-linha--e2" aria-hidden="true" />
            <span className="nl-linha nl-linha--d1" aria-hidden="true" />
            <span className="nl-linha nl-linha--d2" aria-hidden="true" />

            <span className="nl-rotulo">
                <img src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" width={16} height={16} />
                {newsletter.textos.selo}
            </span>
            <h2 className="nl-titulo" id="newsletter-heading">
                {newsletter.textos.titulo}
            </h2>
            <p className="sr-only" id="newsletter-description">
                {t("Cadastre o seu e-mail e receba novidades e promoções exclusivas.")}
            </p>
            <form
                className="nl-form"
                aria-labelledby="newsletter-heading"
                aria-describedby="newsletter-description"
                onSubmit={(e) => {
                    e.preventDefault();
                    if (!canSubmitNewsletter) return;
                    setIsNewsletterConsentOpen(true);
                }}
            >
                <label className="nl-campo">
                    <EnvelopeSimpleIcon aria-hidden="true" />
                    <input
                        type="email"
                        placeholder={campoEmail.exemplo}
                        id="newsletter-email"
                        name="newsletter-email"
                        autoComplete="email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.currentTarget.value)}
                        required
                        aria-label={campoEmail.rotulo}
                    />
                </label>
                <button
                    className="nl-botao"
                    type="submit"
                    id="newsletter-submit"
                    aria-label={t("Enviar e-mail para cadastro na newsletter")}
                >
                    {newsletter.textos.botao}
                    <PaperPlaneTiltIcon weight="bold" aria-hidden="true" />
                </button>
            </form>
        </NewsletterFaixa>
        <div className="line" role="separator" aria-hidden="true"></div>
        <Navegation aria-label={t("Links do rodapé")}>
            <div className="navegation__company">
                <ExportedImage
                    className="navegation__image"
                    alt={t("Logotipo Fast Sistemas Construtivos")}
                    title="Fast Sistemas Construtivos"
                    src={Logo}
                    width={220}
                    height={60}
                    loading="lazy"
                />
                <Text as="p" className="navegation__slogan">
                    {t("Inovação construtiva, confiança garantida.")}
                </Text>
                <ol className="navegation__socials" aria-label={t("Redes sociais")}>
                    {FOOTER_SOCIAL_LINKS.map((social) => (
                        <li 
                            className="navegation__social-item" 
                            key={social.label}
                        >
                            <a
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${t("Seguir no")} ${social.label} ${t("(abre em nova aba)")}`}
                            >
                                <span
    className="fast-social-brand"
    data-brand={social.label.toLowerCase()}
    aria-hidden="true"
>
    {social.label === "Facebook" ? <FaFacebook /> :
     social.label === "Instagram" ? <FaInstagram /> :
     social.label === "YouTube" ? <FaYoutube /> :
     social.label === "LinkedIn" ? <FaLinkedin /> :
     <Icon svg={social.icon} />}
</span>
                            </a>
                        </li>
                    ))}
                </ol>
            </div>
            <nav className="navegation__routes" aria-label={t("Menu de navegação do rodapé")}>
                {FOOTER_MENUS.map((section) => {
                    const menuId = `footer-menu-${section.title.toLowerCase().replace(/\s+/g, '-').normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`;
                    return (
                    <div className={`navegation__menu${section.title === "Ecossistema" ? " navegation__menu--ecossistema" : ""}`} key={section.title}>
                        <Text as="h3" className="navegation__menu-title" id={menuId}>
                            {t(section.title)}
                        </Text>
                        <ul className="navegation__menu-list" aria-labelledby={menuId}>
                            {section.items.map((item) => (
                                <li 
                                    className={`navegation__menu-link${isLinkActive(item.href) ? ' is-active' : ''}`}
                                    key={`${section.title}-${item.label}`}
                                    style={{ '--link-color': item.colorKey } as React.CSSProperties}
                                > 
                                    {item.href ? (
                                    <a
                                        data-cta={`rodape_${item.label.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_")}`}
                                        href={hrefTraduzido(item.href, t, rota)}
                                        hrefLang={item.href.startsWith("/politicas") ? hrefLangPt : undefined}
                                        target={item.targetBlank ? "_blank" : undefined}
                                        rel={item.targetBlank ? "noopener noreferrer" : undefined}
                                        aria-current={isLinkActive(item.href) ? "page" : undefined}
                                        aria-label={item.targetBlank ? `${t(item.label)} ${t("(abre em nova aba)")}` : idioma === "es" ? `${t(item.label)}: ${t(section.title)}` : `${item.label} — ${section.title}`}
                                    >
                                        {item.icon ? <Icon svg={item.icon} style={{ color: isLinkActive(item.href) ? item.colorKey : item.colorKey }} aria-hidden="true" /> : null}
                                        {t(item.label)}
                                    </a>
                                    ) : (
                                        <span className="navegation__menu-texto">
                                            {item.icon ? <Icon svg={item.icon} style={{ color: item.colorKey }} aria-hidden="true" /> : null}
                                            {t(item.label)}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                    );
                })}
            </nav>
        </Navegation>
        <div className="line" role="separator" aria-hidden="true"></div>
        <Policies>
            <Text as="p" className="policies__copyright">
                {t("© 2026 Fast Sistemas Construtivos. Todos os direitos reservados.")}
            </Text>
            <ul className="policies__links" aria-label={t("Políticas")}>
                {FOOTER_POLITICAS.map((p) => (
                    <li key={p.href}>
                        <Link href={p.href} prefetch={false} hrefLang={hrefLangPt} data-cta={`rodape_politica_${p.href.split("/").pop()}`}>{t(p.label)}</Link>
                    </li>
                ))}
            </ul>
        </Policies>

        {isNewsletterConsentOpen ? (
            <>
                <NewsletterBackdrop onClick={() => {
                    if (newsletterModalState === "loading") return;
                    setIsNewsletterConsentOpen(false);
                }} />
                <NewsletterModal
                    role="dialog"
                    aria-modal="true"
                    aria-label={t("Consentimento para newsletter")}
                    onClick={(e) => e.stopPropagation()}
                >
                    <AnimatePresence mode="wait" initial={false}>
                        {newsletterModalState === "consent" ? (
                            <motion.div
                                key="consent"
                                className="modal__step"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                            >
                                <Text as="h3" className="modal__title">
                                    {newsletter.textos.confirma_titulo}
                                </Text>
                                {camposNovos.length ? (
                                    <div className="modal__campos" role="group" aria-label={t("Campos do formulário")}>
                                        <CamposDoFormulario
                                            campos={camposNovos}
                                            valores={newsletterValores}
                                            aoMudar={(chave, valor) => setNewsletterValores((v) => ({ ...v, [chave]: valor }))}
                                            visual={{ legenda: "modal__legenda", input: "modal__input" }}
                                            atributos={{}}
                                            prefixo="newsletter"
                                        />
                                        {newsletterTentou ? <AvisoDoFormulario campos={camposNovos} valores={newsletterValores} aceite /> : null}
                                    </div>
                                ) : null}
                                <Text as="p" className="modal__text">
                                    {t("Ao prosseguir, você confirma que leu e concorda com a nossa")}{" "}
                                    <Link href="/politicas/privacidade" prefetch={false} hrefLang={hrefLangPt}>{t("Política de Privacidade")}</Link>{t(", os")}{" "}
                                    <Link href="/politicas/termos" prefetch={false} hrefLang={hrefLangPt}>{t("Termos de Uso")}</Link>{t(" e a")}{" "}
                                    <Link href="/politicas/cookies" prefetch={false} hrefLang={hrefLangPt}>{t("Política de Cookies")}</Link>.
                                </Text>
                                <div className="modal__actions">
                                    <NewsletterConfirmButton
                                        type="button"
                                        variant="solid"
                                        onClick={async () => {
                                            if (!camposNovos.every((c) => respostaOk(c, newsletterValores, idioma))) {
                                                setNewsletterTentou(true);
                                                return;
                                            }
                                            setNewsletterError(null);
                                            setNewsletterModalState("loading");
                                            const startedAt = performance.now();
                                            try {
                                                await submitNewsletter(newsletterEmail);
                                                const elapsed = performance.now() - startedAt;
                                                const remaining = Math.max(0, NEWSLETTER_LOADING_MIN_MS - elapsed);
                                                if (remaining > 0) {
                                                    await new Promise((r) => setTimeout(r, remaining));
                                                }
                                                setNewsletterModalState("success");
                                                setNewsletterSubmitted(true);
                                                window.setTimeout(() => {
                                                    setIsNewsletterConsentOpen(false);
                                                    setNewsletterEmail("");
                                                    setNewsletterValores({});
                                                    newsletterEnvio.current = { de: "", id: "" };
                                                }, NEWSLETTER_SUCCESS_VISIBLE_MS);
                                            } catch (err) {
                                                const message = err instanceof Error
                                                    ? err.message
                                                    : t("Ops! Algo deu errado ao enviar seu e-mail. Por favor, tente novamente.");
                                                setNewsletterError(message);
                                                setNewsletterModalState("error");
                                            }
                                        }}
                                    >
                                        {t("Concordo e enviar")}
                                    </NewsletterConfirmButton>
                                    <NewsletterCancelButton
                                        type="button"
                                        variant="outline"
                                        onClick={() => setIsNewsletterConsentOpen(false)}
                                    >
                                        {t("Cancelar")}
                                    </NewsletterCancelButton>
                                </div>
                            </motion.div>
                        ) : null}

                        {newsletterModalState === "loading" ? (
                            <motion.div
                                key="loading"
                                className="modal__step modal__step--center"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                            >
                                <NewsletterFeedback>
                                    <div className="feedback__icon" aria-hidden="true">
                                        <span className="feedback__spinner" />
                                    </div>
                                    <Text as="p" className="feedback__text">
                                        {t("1 segundo, estamos validando")}<br />{t("suas informações")}
                                    </Text>
                                </NewsletterFeedback>
                            </motion.div>
                        ) : null}

                        {newsletterModalState === "success" ? (
                            <motion.div
                                key="success"
                                className="modal__step modal__step--center"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                            >
                                <NewsletterFeedback>
                                    <div className="feedback__icon" aria-hidden="true">
                                        <CheckIcon weight="bold" />
                                    </div>
                                    <Text as="p" className="feedback__text">{newsletter.textos.ok_texto}</Text>
                                </NewsletterFeedback>
                            </motion.div>
                        ) : null}

                        {newsletterModalState === "error" ? (
                            <motion.div
                                key="error"
                                className="modal__step"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                            >
                                <NewsletterFeedback>
                                    <div className="feedback__icon" aria-hidden="true">
                                        <XCircleIcon />
                                    </div>
                                    <Text as="p" className="feedback__text">{newsletterError ?? t("Teve um erro, tente novamente")}</Text>
                                </NewsletterFeedback>
                                <div className="modal__actions" style={{ marginTop: 4 }}>
                                    <NewsletterConfirmButton
                                        type="button"
                                        variant="solid"
                                        onClick={() => setNewsletterModalState("consent")}
                                    >
                                        {t("Tentar novamente")}
                                    </NewsletterConfirmButton>
                                    <NewsletterCancelButton
                                        type="button"
                                        variant="outline"
                                        onClick={() => setIsNewsletterConsentOpen(false)}
                                    >
                                        {t("Fechar")}
                                    </NewsletterCancelButton>
                                </div>
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </NewsletterModal>
            </>
        ) : null}

        {newsletterSubmitted ? (
            <Text as="p" className="policies__terms" style={{ paddingBottom: 12 }}>
                {t("Inscrição registrada. Você pode cancelar a qualquer momento.")}
            </Text>
        ) : null}
    </FooterContainer>
}
