"use client";
import Text from "@/components/ui/Text";
import styled from "@emotion/styled";
import Link from "next/link";
import { AvisoDoFormulario, CamposDoFormulario } from "@/components/forms/CampoDoFormulario";
import { useFormulario } from "@/components/ConteudoCms";
import { digitosDoTelefone, novoEnvio, respostaDe, respostaOk, respostasExtras } from "@/content/formularios";
import Button from "@/components/ui/Button";
import {
    CaretDownIcon,
    ChatCircleTextIcon,
    DotsThreeCircleIcon,
    EnvelopeSimpleIcon,
    HandshakeIcon,
    HouseLineIcon,
    MapPinIcon,
    MapTrifoldIcon,
    PackageIcon,
    PaperPlaneTiltIcon,
    StorefrontIcon,
    WhatsappLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";
import { MOTIVOS_CONTATO, mensagemWhatsApp } from "@/components/forms/motivosContato";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useEffect, useMemo, useRef, useState } from "react";
import STORE_UNITS, { type StoreUnit } from "../lojas/_data/storesDb";
import { buildFormPayload, submitToWebhook } from "@/utils/webhook";
import AnimatedCheckbox from "@/components/forms/AnimatedCheckbox";
import { useFormTracker } from "@/components/analytics/useFormTracker";
import { useIdioma } from "@/i18n/useIdioma";
import { CONTATO_ES } from "./es";

type SubmitState = "idle" | "loading" | "success" | "error";

const ContactContainer = styled.div`
    display: flex;
    width: 100%;
    padding-top: var(--fast-top);
    margin-bottom: var(--fast-section-space);
    flex-direction: column;
    align-items: center;
    gap: var(--fast-section-space);

    & .contact__title {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;

        &-title {
            font-size: 38px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-dark);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 28px;
            }
        }

        &-description {
            font-size: 18px;
            line-height: 120%;
            font-weight: 400;
            letter-spacing: -0.5px;
            color: var(--color-muted);
            font-family: var(--font-display);
            width: 60%;
            text-align: center;

            @media (max-width: 768px) {
                font-size: 14px;
                width: 100%;
            }
        }
    }

    & .contact__container {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(32px, 5vw, 80px);
        flex-direction: row;
        position: relative;

        @media (max-width: 768px) {
            flex-direction: column-reverse;
            gap: 48px;
        }
            
        &-infos {
            min-width: 0;
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 24px;
            align-items: flex-start;
            justify-content: center;

            @media (max-width: 768px) {
                width: 100%;
            }

            &-list {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                justify-content: center;
                gap: 24px;
                width: 100%;

                @media (max-width: 768px) {
                    gap: 16px;
                }

                &-item {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: center;
                    gap: 4px;
                    width: 100%;

                    @media (max-width: 768px) {
                        width: 100%;
                    }

                    &-label {
                        font-size: 16px;
                        line-height: 120%;
                        font-weight: 400;
                        color: var(--color-muted);
                        letter-spacing: -0.2px;
                        font-family: var(--font-display);

                        @media (max-width: 768px) {
                            font-size: 14px;
                        }
                    }

                    &-value {
                        font-size: 20px;
                        line-height: 120%;
                        font-weight: 400;
                        color: var(--color-dark);
                        letter-spacing: -0.2px;
                        font-family: var(--font-display);

                        @media (max-width: 768px) {
                            font-size: 16px;
                        }
                    }

                    & .navegation__social-list {
                        display: flex;
                        flex-direction: row;
                        list-style: none;
                        gap: 8px;
                        margin-top: 8px;
                        align-items: center;
                        justify-content: center;

                        &-item {
                            border: 1px solid var(--color-fg);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            border-radius: var(--radius-all);
                            transition: all 0.1s ease-out;

                            &:hover {
                                background-color: var(--color-fg);
                                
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

            }

            &-line {
                width: 100%;
                height: 1px;
                background: #f1f1f1;
            }

            &-stores {
                display: flex;
                align-items: flex-start;
                justify-content: center;
                flex-direction: column;
                gap: 24px;

                &-title {
                    font-size: 22px;
                    line-height: 120%;
                    font-weight: 500;
                    letter-spacing: -0.5px;
                    font-family: var(--font-display);
                }
            }
        }

        &-form {
            min-width: 0;
            flex: 1;
            height: 100%;
            scroll-margin-top: 96px;

            display: flex;
            flex-direction: column;
            gap: 18px;
            width: 100%;

            & .contactForm__grid {
                width: 100%;
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 14px;

                @media (max-width: 768px) {
                    grid-template-columns: repeat(1, minmax(0, 1fr));
                }
            }

            & .contactForm__colSpan2 {
                grid-column: 1 / -1;
            }

            & .contactForm__field {
                width: 100%;
            }

            & .contactForm__input, & .contactForm__textarea {
                width: 100%;
                background: var(--color-surface);
                border: 1px solid var(--color-border);
                border-radius: var(--radius-field);
                padding: 14px 16px;
            }

            & .contactForm__textarea {
                min-height: 140px;
                resize: vertical;
                font: 400 1rem/1.4 var(--font-body);
                color: var(--color-dark);

                &:focus-visible {
                    outline: 2px solid var(--color-accent);
                    outline-offset: 2px;
                }

                &::placeholder { color: var(--color-muted); }
            }

            & .companySelect {
                width: 100%;
                position: relative;

                &.is-open .companySelect__trigger {
                    border-radius: var(--radius-field) var(--radius-field) 0 0;
                    background: #ffffff;
                }

                &__trigger {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 14px 18px;
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-field);
                    background: var(--color-surface);
                    cursor: pointer;
                }

                &__text {
                    font-size: 14px;
                    line-height: 120%;
                    font-weight: 500;
                    letter-spacing: -0.2px;
                    color: var(--color-muted);
                    font-family: var(--font-display);
                    text-align: left;
                    width: 100%;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;

                    &.is-selected {
                        color: var(--color-dark);
                    }
                }

                &__icon {
                    flex: 0 0 auto;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--color-muted);

                    & > svg {
                        width: 18px;
                        height: 18px;
                    }
                }

                &__panel {
                    position: absolute;
                    top: calc(100% - 1px);
                    left: 0;
                    right: 0;
                    z-index: 30;
                    border: 1px solid var(--color-border);
                    border-top: none;
                    border-radius: 0 0 var(--radius-field) var(--radius-field);
                    background: #ffffff;
                    overflow: hidden;
                    box-shadow: 0 18px 38px rgba(0, 0, 0, 0.06);
                }

                &__list {
                    list-style: none;
                    padding: 6px;
                    margin: 0;
                    max-height: 220px;
                    overflow: auto;
                    overscroll-behavior: contain;
                    -webkit-overflow-scrolling: touch;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                &__option {
                    width: 100%;
                    border: none;
                    background: transparent;
                    cursor: pointer;
                    border-radius: 12px;
                    padding: 12px 10px;
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    font-size: 14px;
                    line-height: 120%;
                    font-weight: 600;
                    letter-spacing: -0.2px;
                    color: var(--color-dark);
                    font-family: var(--font-display);
                    transition: background 140ms ease;

                    &:hover {
                        background: #f7f7f7;
                    }

                    &:focus-visible {
                        outline: 2px solid rgba(0, 0, 0, 0.08);
                    }
                }
            }

            & .contactForm__privacy {
                display: flex;
                align-items: center;
                justify-content: flex-start;
                gap: 10px;
            }

            & .contactForm__privacyText {
                font-size: 14px;
                line-height: 120%;
                font-weight: 400;
                letter-spacing: -0.4px;
                color: var(--color-muted);
                font-family: var(--font-display);

                & a {
                    color: var(--color-dark);
                    text-decoration: underline;

                    &:hover {
                        color: var(--color-link);
                    }
                }
            }

            & .contactForm__submit {
                width: 100%;
                justify-content: center;
                border-radius: 999px;
                padding: 16px 18px;
                font-size: 16px;
                letter-spacing: -0.4px;
            }

            & .contactForm__feedback {
                font-size: 13px;
                line-height: 120%;
                letter-spacing: -0.2px;
                font-family: var(--font-display);
                color: var(--color-muted);
            }

            & .contactForm__feedback.is-error {
                color: var(--color-danger, #e5484d);
            }

            & .contactForm__feedback.is-success {
                color: var(--color-success, #1a7f37);
            }
        }
    }

    & .contact__container-infos-stores {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 12px;
    }

    & .storeSelector {
        width: 100%;
        position: relative;

        &.is-open .storeSelector__trigger {
            border-radius: var(--radius-field) var(--radius-field) 0 0;
            background: #ffffff;
        }

        &__trigger {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 14px 18px;
            border: 1px solid var(--color-border);
            border-radius: var(--radius-field);
            background: var(--color-surface);
            cursor: pointer;
            transition: background 160ms ease, border-radius 160ms ease;

            &:hover {
                background: #ffffff;
            }

            &:focus-visible {
                outline: 2px solid rgba(0, 0, 0, 0.08);
                outline-offset: 2px;
            }
        }

        &__triggerText {
            font-size: 14px;
            line-height: 120%;
            font-weight: 500;
            letter-spacing: -0.2px;
            color: var(--color-muted);
            font-family: var(--font-display);
            text-align: left;
            width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;

            &.is-selected {
                color: var(--color-dark);
            }
        }

        &__icon {
            flex: 0 0 auto;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-muted);

            & > svg {
                width: 18px;
                height: 18px;
            }
        }

        &__panel {
            position: absolute;
            top: calc(100% - 1px);
            left: 0;
            right: 0;
            z-index: 30;
            border: 1px solid var(--color-border);
            border-top: none;
            border-radius: 0 0 var(--radius-field) var(--radius-field);
            background: #ffffff;
            overflow: hidden;
            box-shadow: 0 18px 38px rgba(0, 0, 0, 0.06);
        }

        &__search {
            padding: 10px 12px;
            border-bottom: 1px solid #f1f1f1;

            & > input {
                width: 100%;
                border: none;
                background: transparent;
                font-family: var(--font-display);
                font-size: 14px;
                color: var(--color-dark);
                letter-spacing: -0.2px;
                padding: 8px 6px;

                &:focus {
                    outline: none;
                }

                &::placeholder {
                    color: var(--color-muted);
                    font-weight: 400;
                }
            }
        }

        &__list {
            list-style: none;
            padding: 6px;
            margin: 0;
            max-height: 260px;
            overflow: auto;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        &__option {
            width: 100%;
            border: none;
            background: transparent;
            cursor: pointer;
            border-radius: 12px;
            padding: 10px 10px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 2px;
            transition: background 140ms ease;

            &:hover {
                background: #f7f7f7;
            }

            &:focus-visible {
                outline: 2px solid rgba(0, 0, 0, 0.08);
            }
        }

        &__optionName {
            font-size: 14px;
            line-height: 120%;
            font-weight: 600;
            letter-spacing: -0.2px;
            color: var(--color-dark);
            font-family: var(--font-display);
        }

        &__optionMeta {
            font-size: 12px;
            line-height: 120%;
            font-weight: 400;
            letter-spacing: -0.2px;
            color: var(--color-muted);
            font-family: var(--font-display);
        }

        &__empty {
            padding: 14px 12px;
            font-size: 13px;
            line-height: 120%;
            color: var(--color-muted);
            font-family: var(--font-display);
        }

        &__details {
            width: 100%;
            border: 1px solid var(--color-border);
            border-radius: 14px;
            background: #ffffff;
            padding: 12px 14px;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        &__detailsAddress {
            font-size: 14px;
            line-height: 130%;
            font-weight: 400;
            letter-spacing: -0.2px;
            color: var(--color-muted);
            font-family: var(--font-display);
        }

        &__actions {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }

        &__action {
            padding: 10px 12px;
            border-radius: 999px;
            border: 1px solid var(--color-border);
            background: #fafafa;
            font-size: 13px;
            line-height: 120%;
            font-weight: 600;
            letter-spacing: -0.2px;
            color: var(--color-dark);
            font-family: var(--font-display);
            text-decoration: none;
            transition: background 160ms ease;

            &:hover {
                background: #ffffff;
            }
        }
    }

    /* ══════════ Layout novo (dez/2026): faixa "Como podemos ajudar?" + 2 cartões ══════════ */
    gap: 0;
    padding-top: 0;

    & .ct__topo {
        position: relative;
        width: 100vw;
        margin: 0 calc(50% - 50vw);
        padding: calc(var(--fast-top) + 8px) 16px 120px;
        background: #EDEDED;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 10px;
    }

    & .ct__deco {
        position: absolute;
        top: 50%;
        width: 360px;
        height: 360px;
        opacity: 0.1;
        pointer-events: none;
        transform: translateY(-50%);
    }
    & .ct__deco--esq { left: -110px; }
    & .ct__deco--dir { right: -110px; }

    & .ct__titulo {
        position: relative;
        font-family: var(--font-display);
        font-size: 44px;
        line-height: 1.1;
        font-weight: 600;
        letter-spacing: -1.2px;
        color: #191A1A;
    }

    & .ct__sub {
        position: relative;
        font-family: var(--font-body);
        font-size: 15px;
        color: #3C3C3B;
    }

    & .ct__assuntos {
        position: relative;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;
        margin-top: 14px;
        list-style: none;
        padding: 0;
    }

    & .ct__assunto {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        min-height: 44px;
        padding: 0 22px;
        border: 1px solid #3C3C3B;
        border-radius: 999px;
        background: transparent;
        font-family: var(--font-body);
        font-size: 14px;
        font-weight: 600;
        color: #191A1A;
        cursor: pointer;
        transition: background-color 160ms ease, color 160ms ease;

        & svg { width: 20px; height: 20px; flex: none; }

        &:hover { background: #FFFFFF; }
        &[aria-pressed="true"] { background: #191A1A; border-color: #191A1A; color: #FFFFFF; }
        &:focus-visible { outline: 2px solid #191A1A; outline-offset: 2px; }
    }

    & .ct__cards.ct__cards {
        position: relative;
        width: 100%;
        max-width: 1210px;
        margin: -84px auto var(--fast-section-space);
        display: grid;
        grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
        gap: 24px;
        /* os dois cartões com a mesma altura, lado a lado */
        align-items: stretch;
    }

    & .ct__card {
        min-width: 0;
        background: #FFFFFF;
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(25, 26, 26, 0.08);
        padding: 32px 30px;
    }

    & .ct__card-titulo {
        font-family: var(--font-display);
        font-size: 24px;
        line-height: 1.2;
        font-weight: 600;
        letter-spacing: -0.6px;
        color: #191A1A;
        margin-bottom: 20px;
    }

    /* formulário */
    & .contact__container-form.contact__container-form { gap: 14px; height: auto; }
    & .contact__container-form .contactForm__grid.contactForm__grid { gap: 14px; }
    & .contact__container-form .contactForm__textarea.contactForm__textarea { min-height: 92px; }
    & .contact__container-form .companySelect__trigger.companySelect__trigger { padding: 13px 16px; justify-content: flex-start; }
    & .contact__container-form .companySelect__icone {
        display: inline-flex;
        color: #3C3C3B;
        & svg { width: 18px; height: 18px; }
    }
    & .contact__container-form .companySelect__text.companySelect__text { flex: 1; }
    & .contact__container-form .contactForm__privacyText.contactForm__privacyText { font-size: 12.5px; line-height: 1.5; }
    & .contact__container-form .contactForm__submit.contactForm__submit {
        border-radius: 6px;
        gap: 12px;
        min-height: 50px;
        & svg { width: 18px; height: 18px; }
    }


    /* atendimento direto */
    & .ct__canais { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 18px; }
    & .ct__canal {
        display: flex;
        align-items: flex-start;
        gap: 14px;
        color: inherit;
        text-decoration: none;

        &:hover .ct__canal-valor { text-decoration: underline; }
    }
    & .ct__canal-icone {
        flex: none;
        width: 38px;
        height: 38px;
        display: grid;
        place-items: center;
        border-radius: 8px;
        background: #EDEDED;
        color: #191A1A;
        & svg { width: 20px; height: 20px; }
    }
    & .ct__canal-rotulo { display: block; font-family: var(--font-body); font-size: 13px; color: #6B6F72; margin-bottom: 2px; }
    & .ct__canal-valor {
        display: block;
        font-family: var(--font-body);
        font-size: 15px;
        font-weight: 600;
        line-height: 1.45;
        color: #191A1A;
        overflow-wrap: anywhere;
    }
    & .ct__linha { height: 1px; background: #E6E6E6; margin: 22px 0; }
    & .ct__lojas-titulo {
        font-family: var(--font-display);
        font-size: 18px;
        font-weight: 600;
        letter-spacing: -0.3px;
        color: #191A1A;
        margin-bottom: 12px;
    }
    & .storeSelector__trigger.storeSelector__trigger { justify-content: flex-start; }
    & .storeSelector__triggerText.storeSelector__triggerText { flex: 1; }
    & .storeSelector__lead { display: inline-flex; color: #3C3C3B; & svg { width: 20px; height: 20px; } }
    & .storeSelector__details.storeSelector__details { margin-top: 10px; }
    /* cartão da direita: redes sociais encostadas no rodapé do cartão (fica alinhado com o botão Enviar) */
    & aside.ct__card { display: flex; flex-direction: column; }
    & aside.ct__card .ct__redes.ct__redes { margin-top: auto; padding-top: 20px; }

    & .ct__redes {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 20px;
    }
    & .ct__redes-rotulo { font-family: var(--font-body); font-size: 13px; color: #3C3C3B; }
    & .ct__redes-lista { list-style: none; display: flex; gap: 10px; padding: 0; margin: 0; }
    & .ct__rede {
        width: 42px;
        height: 42px;
        display: grid;
        place-items: center;
        border: 1px solid #E6E6E6;
        border-radius: 8px;
        background: #FFFFFF;
        transition: border-color 160ms ease;
        & svg { width: 22px; height: 22px; }
        &:hover { border-color: #3C3C3B; }
    }
    & .ct__rede[data-brand="facebook"] { color: #0866FF; }
    & .ct__rede[data-brand="youtube"] { color: #FF0000; }
    & .ct__rede[data-brand="linkedin"] { color: #0A66C2; }
    & .ct__rede[data-brand="instagram"] .ct__rede-insta {
        width: 24px;
        height: 24px;
        display: grid;
        place-items: center;
        border-radius: 7px;
        color: #FFFFFF;
        background: radial-gradient(circle at 30% 100%, #FFD600 0%, #FF7A00 25%, #FF0169 50%, #D300C5 75%, #7638FA 100%);
        & svg { width: 16px; height: 16px; }
    }

    @media (max-width: 1240px) {
        & .ct__cards.ct__cards { padding: 0 16px; }
    }

    @media (max-width: 900px) {
        & .ct__cards.ct__cards { grid-template-columns: minmax(0, 1fr); }
    }

    /* celular: tudo mais compacto para encurtar a rolagem */
    @media (max-width: 768px) {
        & .ct__topo { padding: calc(var(--fast-top) - 4px) 12px 70px; gap: 6px; }
        & .ct__deco { width: 170px; height: 170px; transform: none; opacity: 0.12; }
        & .ct__deco--esq { left: -70px; top: -30px; }
        & .ct__deco--dir { right: -70px; top: auto; bottom: -50px; }
        & .ct__titulo { font-size: 30px; letter-spacing: -0.8px; }
        & .ct__sub { font-size: 13.5px; }
        & .ct__assuntos {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
            margin-top: 10px;
        }
        & .ct__assunto {
            width: 100%;
            flex-direction: column;
            justify-content: center;
            gap: 4px;
            min-height: 62px;
            padding: 8px 4px;
            border-radius: 10px;
            font-size: 12.5px;
            line-height: 1.2;
            & svg { width: 18px; height: 18px; }
        }
        & .ct__cards.ct__cards { margin: -50px auto 32px; gap: 14px; padding: 0; }
        & .ct__canal-valor--email { overflow-wrap: normal; word-break: normal; }
        margin-bottom: 0;
        & .ct__card { padding: 20px 16px; border-radius: 14px; }
        & .ct__card-titulo { font-size: 21px; margin-bottom: 14px; }
        & .contact__container-form.contact__container-form { gap: 12px; }
        & .contact__container-form .contactForm__grid.contactForm__grid { gap: 10px; }
        & .contact__container-form .contactForm__textarea.contactForm__textarea { min-height: 84px; padding: 12px 14px; }
        & .contact__container-form .contactForm__submit.contactForm__submit { min-height: 46px; }
        & .ct__canais { gap: 12px; }
        & .ct__canal-icone { width: 34px; height: 34px; & svg { width: 18px; height: 18px; } }
        & .ct__canal-valor { font-size: 14px; }
        & .ct__linha { margin: 16px 0; }
        & .ct__lojas-titulo { font-size: 16px; margin-bottom: 10px; }
        & .ct__redes { margin-top: 14px; }
        & .ct__rede { width: 38px; height: 38px; }
    }

    /* motivo: 5 pílulas; seletor de estado no mesmo visual dos campos */
    & .contact__container-form .contactForm__select {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
        & select {
            width: 100%;
            min-height: 50px;
            appearance: none;
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-field);
            padding: 0 40px 0 44px;
            font: 400 14px/1.2 var(--font-body);
            color: var(--color-muted);
            cursor: pointer;
            &.is-selected { color: var(--color-dark); }
            &:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
        }
        & .contactForm__select-icone, & .contactForm__select-seta {
            position: absolute;
            display: inline-flex;
            pointer-events: none;
            color: #3C3C3B;
            & svg { width: 18px; height: 18px; }
        }
        & .contactForm__select-icone { left: 16px; }
        & .contactForm__select-seta { right: 16px; }
    }
    & .contactForm__feedback.is-success a { color: inherit; text-decoration: underline; }
    & .contact__container-form .companySelect__trigger.companySelect__trigger { min-height: 51px; }
    & .contact__container-form .contactForm__select select { min-height: 51px; }
    /* cartão do formulário: botão no rodapé, alinhado com as redes sociais do cartão ao lado */
    & .ct__card:has(> .contact__container-form) { display: flex; flex-direction: column; }
    & .ct__card > .contact__container-form.contact__container-form { flex: 1; }
    & .contact__container-form .contactForm__privacy { margin-top: auto; }

    @media (max-width: 768px) {
        & .ct__assuntos.ct__assuntos { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
        & .ct__assunto.ct__assunto { min-height: 60px; padding: 8px 2px; font-size: 11px; }
        /* estado e cidade lado a lado no celular, para encurtar o formulário */
        & .contact__container-form .contactForm__grid.contactForm__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        & .contact__container-form .contactForm__field { grid-column: 1 / -1; }
        & .contact__container-form .contactForm__field.contactForm__metade { grid-column: auto; }
    }

    /* formulário no visual do pop-up de WhatsApp: rótulo em cima de cada campo, UF + cidade, botão verde */
    & .contact__container-form .ct__campos.ct__campos {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px 14px;
    }
    & .ct__campo { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
    & .ct__legenda { font-family: var(--font-body); font-size: 12px; font-weight: 600; color: #191A1A; letter-spacing: 0.1px; }
    & .contact__container-form .ct__campo .contactForm__input {
        min-height: 48px;
        border-radius: 8px;
        border-color: #D9D9D9;
        background: #FFFFFF;
        &:focus-within { outline: none; border-color: #191A1A; }
        & > svg { width: 18px; height: 18px; color: #6B6B6B; }
    }

    & .campo__area {
        padding: 12px 14px;
        border-color: #D9D9D9;
        border-radius: 8px;
        background: #FFFFFF;
        font-size: 15px;
    }
    & .campo--largo { grid-column: 1 / -1; }
    & .ct__linha-local {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: 120px minmax(0, 1fr);
        gap: 14px;
    }
    & .ct__linha-local--meio { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    & .ct__select {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
        & select {
            width: 100%;
            min-height: 51px;
            appearance: none;
            border: 1px solid #D9D9D9;
            border-radius: 8px;
            background: #FFFFFF;
            padding: 0 36px 0 14px;
            font: 400 15px/1.2 var(--font-body);
            color: #8A8A8A;
            cursor: pointer;
            &.is-selected { color: #191A1A; }
            &:focus { outline: none; border-color: #191A1A; }
        }
        & .ct__select-seta {
            position: absolute;
            right: 14px;
            width: 16px;
            height: 16px;
            color: #6B6B6B;
            pointer-events: none;
        }
    }
    & .contact__container-form .ct__enviar.ct__enviar {
        width: 100%;
        max-width: none;
        min-height: 50px;
        gap: 10px;
        border-radius: 0;
        & svg { width: 20px; height: 20px; }
    }

    @media (max-width: 768px) {
        & .contact__container-form .ct__campos.ct__campos { grid-template-columns: minmax(0, 1fr); gap: 10px; }
        & .ct__campo { gap: 4px; }
        & .ct__linha-local { grid-template-columns: 104px minmax(0, 1fr); gap: 10px; }
        & .ct__linha-local--meio { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        & .contact__container-form .ct__campo .contactForm__input, & .ct__select select { min-height: 44px; }
        & .contact__container-form .ct__enviar.ct__enviar { min-height: 46px; }
    }
`


// Página do Next não recebe props próprias: os dados de contato ficam como constantes
const email = "atendimento@fastsistemasconstrutivos.com.br";
const phone = "+55 (21) 99288-2282";
const adress = "Avenida Roberto Silveira, 251 - Centro, Miguel Pereira - RJ, CEP 26900-000";

// id e name de sempre dos campos do código
const ATRIBUTOS = {
    nome: { id: "contact-name", name: "name" },
    email: { id: "contact-email", name: "email", autoComplete: "email" },
    telefone: { id: "contact-whatsapp", name: "whatsapp", autoComplete: "tel" },
    motivo: { id: "contact-motivo", name: "motivo" },
    estado: { id: "contact-estado", name: "estado", autoComplete: "address-level1" },
    cidade: { id: "contact-cidade", name: "cidade", autoComplete: "address-level2" },
};

export default function ContactPage() {

    const { t, rota, idioma } = useIdioma(CONTATO_ES);
    const selectorRef = useRef<HTMLDivElement | null>(null);
    const searchRef = useRef<HTMLInputElement | null>(null);

    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const [storeQuery, setStoreQuery] = useState("");
    const [selectedStore, setSelectedStore] = useState<StoreUnit | null>(null);

    const companyRef = useRef<HTMLDivElement | null>(null);
    const [isCompanyOpen, setIsCompanyOpen] = useState(false);
    // campos, textos e destino editáveis no CMS (content/formularios.ts); as respostas ficam em português
    const form = useFormulario("contato", t);
    const [valores, setValores] = useState<Record<string, string>>({});
    const envio = useRef({ de: "", id: "" });
    const [tentou, setTentou] = useState(false);
    const campoMotivo = form.campos.find((c) => c.original && c.chave === "motivo" && c.tipo === "escolha");
    const motivo = valores.motivo ?? "";
    const [agreed, setAgreed] = useState(false);
    const [submitState, setSubmitState] = useState<SubmitState>("idle");
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [whatsLead, setWhatsLead] = useState<string>("");
    const { trackView, trackStart, trackSubmit } = useFormTracker("contato-pagina");
    const formRef = useRef<HTMLFormElement | null>(null);

    // Track form view only when the form section scrolls into viewport
    useEffect(() => {
      const el = formRef.current;
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { trackView(); observer.disconnect(); } },
        { threshold: 0.2 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [trackView]);

    // Botões do topo: as opções do campo "Motivo do contato", com o rótulo curto e o ícone das que são do código.
    const ICONES_MOTIVO = { varejo: StorefrontIcon, atacado: PackageIcon, casas: HouseLineIcon, franquia: HandshakeIcon, outro: DotsThreeCircleIcon };
    const MOTIVOS = (campoMotivo?.opcoes ?? []).map((o) => {
        const m = MOTIVOS_CONTATO.find((x) => x.valor === o.valor);
        return { valor: o.valor, label: o.label, curto: m && o.label === t(m.valor) ? t(m.curto) : o.label, icone: ICONES_MOTIVO[m?.id ?? "outro"] };
    });

    const filteredStores = useMemo(() => {
        const rawQ = storeQuery.trim();
        if (!rawQ) return STORE_UNITS;

        const norm = (s: string) =>
            s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

        const q = norm(rawQ);
        const qWords = q.split(/\s+/).filter((w) => w.length >= 2);

        // Bigram / Dice coefficient para tolerância a erros de digitação
        const bg = (s: string) => {
            const set = new Set<string>();
            for (let i = 0; i < s.length - 1; i++) set.add(s.slice(i, i + 2));
            return set;
        };
        const dice = (a: string, b: string) => {
            if (a === b) return 1;
            if (a.length < 2 || b.length < 2) return 0;
            const bA = bg(a), bB = bg(b);
            let hit = 0;
            for (const x of bA) if (bB.has(x)) hit++;
            return (2 * hit) / (bA.size + bB.size);
        };

        return STORE_UNITS.filter((store) => {
            const hay = norm(`${store.name} ${store.city} ${store.state}`);

            // Match direto por substring
            if (hay.includes(q)) return true;

            // Match por palavras (fuzzy)
            if (qWords.length === 0) return false;
            const hayWords = hay.split(/\s+/).filter((w) => w.length >= 2);
            return qWords.every((qw) =>
                hayWords.some(
                    (hw) =>
                        hw.includes(qw) ||
                        hw.startsWith(qw) ||
                        qw.startsWith(hw) ||
                        dice(qw, hw) >= 0.5
                )
            );
        });
    }, [storeQuery]);

    useEffect(() => {
        if (!isSelectorOpen) return;
        const id = window.setTimeout(() => searchRef.current?.focus(), 0);
        return () => window.clearTimeout(id);
    }, [isSelectorOpen]);

    useEffect(() => {
        const handlePointerDown = (event: MouseEvent | TouchEvent) => {
            const target = event.target as Node | null;
            if (!target) return;
            const clickedStore = selectorRef.current?.contains(target) ?? false;
            const clickedCompany = companyRef.current?.contains(target) ?? false;
            if (clickedStore || clickedCompany) return;
            setIsSelectorOpen(false);
            setIsCompanyOpen(false);
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("touchstart", handlePointerDown);
        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("touchstart", handlePointerDown);
        };
    }, []);

    const isFormValid = agreed && form.campos.every((c) => respostaOk(c, valores, idioma));

    const phoneDigits = phone.replace(/\D/g, "");
    const whatsappUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(idioma === "es" ? "¡Hola! Vengo de la página de contacto del sitio de Fast Sistemas Construtivos y me gustaría hablar sobre un proyecto. ¿Pueden ayudarme?" : "Olá! Vim pela página de contato do site da Fast Sistemas Construtivos e gostaria de falar sobre um projeto. Podem me ajudar?")}`;


    const escolherMotivo = (valor: string) => {
        trackStart();
        setValores((v) => ({ ...v, motivo: valor }));
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    // endereço em duas linhas: rua / cidade
    const [enderecoLinha1, enderecoLinha2] = adress.split(/,\s*(?=Miguel)/);

    return <ContactContainer>
        <section className="ct__topo" aria-labelledby="ct-titulo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ct__deco ct__deco--esq" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ct__deco ct__deco--dir" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" />
            <Text as="h1" className="ct__titulo" id="ct-titulo">{form.textos.pagina_titulo}</Text>
            <Text as="p" className="ct__sub">{form.textos.pagina_texto}</Text>
            {MOTIVOS.length ? <ul className="ct__assuntos">
                {MOTIVOS.map(({ valor, label, curto, icone: Icone }) => (
                    <li key={valor}>
                        <button
                            type="button"
                            className="ct__assunto"
                            aria-pressed={motivo === valor}
                            aria-label={label}
                            onClick={() => escolherMotivo(valor)}
                        >
                            <Icone aria-hidden="true" />
                            {curto}
                        </button>
                    </li>
                ))}
            </ul> : null}
        </section>

        <div className="ct__cards contact__container">
            <div className="ct__card">
            <Text as="h2" className="ct__card-titulo">{form.textos.titulo}</Text>
            <form
                ref={formRef}
                className="contact__container-form"
                id="contactForm"
                onSubmit={async (e) => {
                    e.preventDefault();
                    if (submitState === "loading") return;

                    if (!isFormValid) {
                        setSubmitError(t("Preencha todos os campos e aceite a política."));
                        setSubmitState("error");
                        return;
                    }

                    setSubmitError(null);
                    setSubmitState("loading");

                    try {
                        const de = (chave: string) => respostaDe(chave, form.campos, valores, idioma);
                        const fone = digitosDoTelefone(de("telefone"), idioma);
                        envio.current = novoEnvio(envio.current, valores);
                        const payload = buildFormPayload({
                            formTag: "CONTATO",
                            formName: "Contato - Página de Contato",
                            name: de("nome"),
                            email: de("email"),
                            phone: fone,
                            extra: {
                                motivo: de("motivo"),
                                subject: de("motivo"),
                                estado: de("estado"),
                                cidade: de("cidade"),
                                ...(idioma === "es" ? { phone_raw: fone, phone_e164: fone && `+${fone}` } : {}),
                                submission_id: envio.current.id,
                                campos_extras: respostasExtras(form.campos, valores, idioma),
                            },
                        });

                        await submitToWebhook(payload, form.urlCms);
                        trackSubmit();

                        // Depois do envio, segue direto para o WhatsApp do pré-vendas com os dados do lead.
                        const texto = mensagemWhatsApp(idioma, {
                            nome: de("nome"), cidade: de("cidade"), estado: de("estado"),
                            motivo: campoMotivo?.opcoes.find((o) => o.valor === motivo)?.label ?? de("motivo"),
                        });
                        const destinoWhats = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(texto)}`;
                        setWhatsLead(destinoWhats);
                        setSubmitState("success");
                        window.location.assign(destinoWhats);
                    } catch (err) {
                        const message = idioma === "es" ? "No se pudo enviar. Inténtalo de nuevo." : err instanceof Error ? err.message : "Não foi possível enviar. Tente novamente.";
                        setSubmitError(message);
                        setSubmitState("error");
                    }
                }}
            >
                <div className="contactForm__grid ct__campos">
                    <CamposDoFormulario
                        campos={form.campos}
                        valores={valores}
                        aoMudar={(chave, valor) => { trackStart(); setValores((v) => ({ ...v, [chave]: valor })); }}
                        visual={{ campo: "ct__campo", legenda: "ct__legenda", input: "contactForm__input", select: "ct__select", seta: "ct__select-seta" }}
                        atributos={ATRIBUTOS}
                        prefixo="contact"
                        linha={`ct__linha-local ${idioma === "es" ? "ct__linha-local--meio" : ""}`}
                    />
                </div>

                <div className="contactForm__privacy">
                    <AnimatedCheckbox
                        checked={agreed}
                        onChange={setAgreed}
                        id="contact_privacy_agreement"
                        required
                    />
                    <Text as="p" className="contactForm__privacyText">
                        {t("Declaro que li e aceito a")}{" "}
                        <Link href={rota("/politicas/privacidade")} hrefLang={idioma === "es" ? "pt-BR" : undefined}>{t("Política de Privacidade")}</Link>{t(" e")}{" "}
                        <Link href={rota("/politicas/termos")} hrefLang={idioma === "es" ? "pt-BR" : undefined}>{t("Termos de Uso")}</Link>.
                        {" "}{t("Autorizo o uso dos meus dados para atendimento e ações de marketing da Fast.")}
                    </Text>
                </div>

                <Button
                    type="submit"
                    className="contactForm__submit ct__enviar"
                    variant="contact"
                    aria-disabled={!isFormValid || submitState === "loading"}
                    onClick={(e) => {
                        if (!isFormValid || submitState === "loading") {
                            e.preventDefault();
                            setTentou(true);
                        }
                    }}
                >
                    {submitState === "loading" ? t("Enviando...") : form.textos.botao}
                    <WhatsAppIcon className="fast-contact-icon" />
                </Button>

                {tentou ? <AvisoDoFormulario campos={form.campos} valores={valores} aceite={agreed} /> : null}
                {submitState === "error" && submitError ? (
                    <div className="contactForm__feedback is-error">{submitError}</div>
                ) : null}
                {submitState === "success" ? (
                    <div className="contactForm__feedback is-success">
                        {form.textos.ok_texto}{" "}
                        {whatsLead ? <a href={whatsLead}>{t("Se não abrir, toque aqui.")}</a> : null}
                    </div>
                ) : null}
            </form>
            </div>

            <aside className="ct__card" aria-labelledby="ct-atendimento">
                <Text as="h2" className="ct__card-titulo" id="ct-atendimento">{t("Atendimento direto")}</Text>
                <ul className="ct__canais">
                    <li>
                        <a className="ct__canal" href={`mailto:${email}`}>
                            <span className="ct__canal-icone" aria-hidden="true"><EnvelopeSimpleIcon /></span>
                            <span>
                                <span className="ct__canal-rotulo">{t("E-mail")}</span>
                                <span className="ct__canal-valor ct__canal-valor--email">{email.split("@")[0]}@<wbr />{email.split("@")[1]}</span>
                            </span>
                        </a>
                    </li>
                    <li>
                        <a className="ct__canal" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            <span className="ct__canal-icone" aria-hidden="true"><WhatsappLogoIcon /></span>
                            <span>
                                <span className="ct__canal-rotulo">WhatsApp</span>
                                <span className="ct__canal-valor">{phone}</span>
                            </span>
                        </a>
                    </li>
                    <li>
                        <a className="ct__canal" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adress)}`} target="_blank" rel="noopener noreferrer">
                            <span className="ct__canal-icone" aria-hidden="true"><MapPinIcon /></span>
                            <span>
                                <span className="ct__canal-rotulo">{t("Endereço")}</span>
                                <span className="ct__canal-valor">{enderecoLinha1}{enderecoLinha2 ? <><br />{enderecoLinha2}</> : null}</span>
                            </span>
                        </a>
                    </li>
                </ul>

                <div className="ct__linha" aria-hidden="true" />

                <Text as="h3" className="ct__lojas-titulo">{t("Encontre uma loja Fast")}</Text>
                    <div ref={selectorRef} className={`storeSelector ${isSelectorOpen ? "is-open" : ""}`}
                    >
                        <button
                            type="button"
                            className="storeSelector__trigger"
                            onClick={() => setIsSelectorOpen((v) => !v)}
                            aria-haspopup="listbox"
                            aria-expanded={isSelectorOpen}
                        >
                            <span className="storeSelector__lead" aria-hidden="true"><StorefrontIcon /></span>
                            <span
                                className={`storeSelector__triggerText ${selectedStore ? "is-selected" : ""}`}
                            >
                                {selectedStore ? selectedStore.name : t("Selecione uma loja")}
                            </span>
                            <span className="storeSelector__icon" aria-hidden="true">
                                <CaretDownIcon />
                            </span>
                        </button>

                        {isSelectorOpen ? (
                            <div className="storeSelector__panel">
                                <div className="storeSelector__search">
                                    <input
                                        ref={searchRef}
                                        value={storeQuery}
                                        onChange={(e) => setStoreQuery(e.target.value)}
                                        placeholder={t("Buscar por cidade, estado ou nome")}
                                        aria-label={t("Buscar loja")}
                                    />
                                </div>

                                {filteredStores.length === 0 ? (
                                    <div className="storeSelector__empty">{t("Nenhuma loja encontrada.")}</div>
                                ) : (
                                    <ul className="storeSelector__list" role="listbox" data-lenis-prevent>
                                        {filteredStores.map((store) => (
                                            <li key={store.id}>
                                                <button
                                                    type="button"
                                                    className="storeSelector__option"
                                                    onClick={() => {
                                                        setSelectedStore(store);
                                                        setIsSelectorOpen(false);
                                                        setStoreQuery("");
                                                    }}
                                                    role="option"
                                                    aria-selected={selectedStore?.id === store.id}
                                                >
                                                    <span className="storeSelector__optionName">
                                                        {store.name}
                                                        {store.comingSoon ? (
                                                            <span style={{
                                                                display: "inline-block",
                                                                marginLeft: 8,
                                                                fontSize: 11,
                                                                fontWeight: 600,
                                                                letterSpacing: "-0.2px",
                                                                padding: "2px 8px",
                                                                borderRadius: 100,
                                                                background: "#f0f0f0",
                                                                color: "var(--color-muted)",
                                                                verticalAlign: "middle",
                                                            }}>
                                                                {t("Em breve")}
                                                            </span>
                                                        ) : null}
                                                    </span>
                                                    <span className="storeSelector__optionMeta">{store.city} - {store.state}</span>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ) : null}
                    </div>

                    {selectedStore ? (
                        <div className="storeSelector__details">
                            {selectedStore.addressLine1 ? (
                                <Text as="p" className="storeSelector__detailsAddress">
                                    {t(selectedStore.addressLine1)}
                                </Text>
                            ) : null}
                            <div className="storeSelector__actions">
                                {selectedStore.mapUrl ? (
                                    <a
                                        className="storeSelector__action"
                                        href={selectedStore.mapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {t("Abrir no mapa")}
                                    </a>
                                ) : null}
                                <Link className="storeSelector__action" href={rota(`/lojas?store=${selectedStore.id}`)}>
                                    {t("Ver detalhes")}
                                </Link>
                            </div>
                        </div>
                    ) : null}
                <div className="ct__redes">
                    <span className="ct__redes-rotulo">{t("Redes sociais")}</span>
                    <ul className="ct__redes-lista">
                        <li><a className="ct__rede" data-brand="facebook" href="https://www.facebook.com/fastsistemasoficial" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook aria-hidden="true" /></a></li>
                        <li><a className="ct__rede" data-brand="instagram" href="https://www.instagram.com/fastsistemasconstrutivo/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><span className="ct__rede-insta"><FaInstagram aria-hidden="true" /></span></a></li>
                        <li><a className="ct__rede" data-brand="youtube" href="https://www.youtube.com/@fastsistemasconstrutivos" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube aria-hidden="true" /></a></li>
                        <li><a className="ct__rede" data-brand="linkedin" href="https://www.linkedin.com/company/fastsistemaconstrutivos" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin aria-hidden="true" /></a></li>
                    </ul>
                </div>
            </aside>
        </div>
    </ContactContainer>
} 