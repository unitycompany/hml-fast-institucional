"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Text from "../ui/Text";
import Input from "./Input";
import { CaretDownIcon, CheckIcon, EnvelopeIcon, PhoneCallIcon, User, XIcon } from "@phosphor-icons/react/dist/ssr";
import { ESTADOS_BR, MOTIVOS_CONTATO, dadosDoLead, motivoPelaPagina, whatsComMensagem } from "./motivosContato";
import AnimatedCheckbox from "./AnimatedCheckbox";
import Button from "../ui/Button";
import styled from "@emotion/styled";
import { AnimatePresence, motion } from "framer-motion";
import { markFormOpened } from "./ExitIntentPopup";
import { buildFormPayload, submitToWebhook } from "@/utils/webhook";
import { getAttribution } from "@/utils/attribution";
import { trackCta } from "@/utils/cta";
import { useFormTracker } from "@/components/analytics/useFormTracker";
import { useIdioma } from "@/i18n/useIdioma";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const OPEN_EVENT = "contact-popup:open";

export interface ContactConversionSource {
    /** Identificador único do botão (ex: "home_hero_cta") */
    buttonId: string;
    /** Página de origem (ex: "/steel-frame") */
    page?: string;
    /** Seção da página (ex: "vantagens", "hero") */
    section?: string;
    /** Rótulo visível do botão (ex: "Entrar em contato") */
    label?: string;
    /** Se preenchido, após o envio do formulário redireciona para esta URL do WhatsApp */
    whatsappUrl?: string;
    /** Motivo já marcado no formulário (um dos valores de MOTIVOS_CONTATO). Sem isso, vem da página. */
    motivo?: string;
}

export function openContactConversionPopup(source?: ContactConversionSource) {
    // Ponto único de rastreamento de "botão que abre formulário" (cta_click).
    // Quem chama esta função não precisa chamar trackCta — evita evento duplicado.
    trackCta(
        source?.buttonId || "contato_form",
        source?.whatsappUrl || "#form-contato",
        source?.section || "conteudo",
        source?.label || "",
    );
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: source }));
}

/* Pop-up de contato / WhatsApp — modelo "Faixa Fast": faixa vermelha no topo (diagonais da marca),
   rótulo "Atendimento Fast", título branco; corpo branco com campos rotulados; botão verde do
   WhatsApp (ou vermelho principal quando é só contato). */
const Container = styled.dialog`
    display: none;
    padding: 0;
    border: none;
    background-color: transparent;
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 999;
    overflow: visible;
    max-height: calc(100dvh - 24px);

    &[open] {
        display: flex;
    }

    &::backdrop {
        background: rgba(10, 10, 10, 0.45);
    }

    & .close {
        position: absolute;
        top: 16px;
        right: 16px;
        z-index: 2;
        width: 32px;
        height: 32px;
        cursor: pointer;
        border-radius: 99px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(25, 26, 26, 0.08);
        color: #191A1A;
        transition: background-color 160ms ease;

        &:hover { background: rgba(25, 26, 26, 0.16); }
        &:focus-visible { outline: 2px solid #191A1A; outline-offset: 2px; }

        & svg {
            width: 16px;
            height: 16px;
        }
    }

    & > form {
        display: flex;
        flex-direction: column;
        width: min(440px, calc(100vw - 32px));
        max-height: calc(100dvh - 24px);
        overflow-y: auto;
        border-radius: 14px;
        background-color: #FFFFFF;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
    }

    /* topo cinza com os símbolos da Fast translúcidos nas laterais (mesmo fundo do topo do /contato) */
    & .form__faixa {
        position: relative;
        overflow: hidden;
        padding: 22px 64px 24px 24px;
        color: #191A1A;
        background: #EDEDED;
    }
    & .form__faixa-deco {
        position: absolute;
        width: 150px;
        height: 150px;
        opacity: 0.12;
        pointer-events: none;
    }
    & .form__faixa-deco--esq { left: -78px; bottom: -62px; }
    & .form__faixa-deco--dir { right: -56px; top: -38px; }
    & .form__faixa > :not(.form__faixa-deco) { position: relative; }

    & .form__rotulo-faixa {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: #3C3C3B;

        & img {
            width: 16px;
            height: 16px;
        }
    }

    & .form__title {
        font-size: 28px;
        line-height: 1.05;
        font-weight: 600;
        letter-spacing: -0.8px;
        color: #191A1A;
        font-family: var(--font-display);
        max-width: 320px;

        @media (max-width: 768px) {
            font-size: 25px;
        }
    }

    /* corpo */
    & .form__corpo {
        padding: 22px 24px 24px;

        @media (max-width: 768px) {
            padding: 18px 18px 20px;
        }
    }

    & .form__step {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 18px;
    }

    & .form__campos {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    & .form__campo {
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: 100%;
    }

    & .form__legenda {
        font-size: 12px;
        font-weight: 600;
        color: #191A1A;
        letter-spacing: 0.1px;
    }

    & .form__input {
        width: 100%;
        min-height: 48px;
        border-radius: 8px;
        border-color: #D9D9D9;
        background: #FFFFFF;

        &:focus-within {
            outline: none;
            border-color: #191A1A;
        }

        & > input::placeholder {
            font-size: 15px;
            font-weight: 400;
            line-height: 1;
        }

        & > svg {
            width: 18px;
            height: 18px;
            color: #6B6B6B;
            fill: #6B6B6B;
        }
    }

    & .form__privacy-policy {
        display: flex;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 10px;
        width: 100%;

        & > p {
            font-size: 12px;
            line-height: 1.4;
            font-weight: 400;
            letter-spacing: -0.2px;
            color: var(--color-muted);

            & label > a {
                color: #191A1A;
                font-weight: 600 !important;
                text-decoration: underline;
                text-underline-offset: 2px;

                &:hover {
                    color: #A91918;
                }
            }
        }
    }

    & .form__buttons {
        display: flex;
        width: 100%;

        & #submit_contact_form {
            width: 100%;
            max-width: none;
            min-height: 52px;
            gap: 10px;
        }

        & #submit_contact_form .fast-contact-icon {
            width: 20px;
            height: 20px;
            flex: none;
        }
    }

    & .form__feedback {
        width: 100%;
        min-height: 220px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        text-align: center;

        & .feedback__icon {
            width: 38px;
            height: 38px;
            display: flex;
            align-items: center;
            justify-content: center;

            & svg {
                width: 26px;
                height: 26px;
            }
        }

        & .feedback__spinner {
            width: 20px;
            height: 20px;
            border-radius: 999px;
            border: 6px solid var(--color-gray-surface);
            border-top-color: #A91918;
            animation: spin 0.9s linear infinite;
        }

        & .feedback__text {
            font-size: 14px;
            line-height: 1.2;
            font-weight: 400;
            letter-spacing: -0.4px;
            color: var(--color-muted);
            font-family: var(--font-alt);
        }

        & .form__buttons {
            justify-content: center;
            margin-top: 8px;
        }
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

    /* motivo / estado / cidade (pré-vendas) */
    & .form__linha {
        display: grid;
        grid-template-columns: 112px minmax(0, 1fr);
        gap: 10px;
    }
    /* espanhol: estado é texto livre, então as duas colunas ficam iguais e os campos alinhados embaixo */
    & .form__linha--meio { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: end; }
    & .form__select {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;

        & select {
            width: 100%;
            min-height: 48px;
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
        & .form__select-seta {
            position: absolute;
            right: 14px;
            width: 16px;
            height: 16px;
            color: #6B6B6B;
            pointer-events: none;
        }
    }

    /* celular: o pop-up ficou com mais campos, então fica mais compacto */
    @media (max-width: 768px) {
        & .form__campos { gap: 9px; }
        & .form__campo { gap: 4px; }
        & .form__input, & .form__select select { min-height: 44px; }
    }
`

type ContactSubmitState = "form" | "loading" | "success" | "error";

function formatBrPhoneWithFixedCountry(input: string) {
    // Keeps +55 fixed and formats as: +55 (21) 98765-4321
    let digits = input.replace(/\D/g, "");
    if (digits.startsWith("55")) digits = digits.slice(2);
    digits = digits.slice(0, 11);

    const ddd = digits.slice(0, 2);
    const rest = digits.slice(2);

    if (!ddd) return "+55";
    if (!rest) return `+55 (${ddd})`;

    const isMobile = rest.length > 8;
    const first = isMobile ? rest.slice(0, 5) : rest.slice(0, 4);
    const second = isMobile ? rest.slice(5, 9) : rest.slice(4, 8);
    const formattedNumber = second ? `${first}-${second}` : first;

    return `+55 (${ddd}) ${formattedNumber}`;
}

export default function ContactConversionFormPopup() {
    const { t, rota, idioma } = useIdioma();
    const hrefLangPt = idioma === "es" ? "pt-BR" : undefined;
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const [submitState, setSubmitState] = useState<ContactSubmitState>("form");
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [telDigits, setTelDigits] = useState("");
    const [agreed, setAgreed] = useState(false);
    const [motivo, setMotivo] = useState("");
    const [estado, setEstado] = useState("");
    const [cidade, setCidade] = useState("");
    const [conversionSource, setConversionSource] = useState<ContactConversionSource | null>(null);
    const { trackView, trackStart, trackSubmit, reset: resetTracker } = useFormTracker("contato");

    const CONTACT_LOADING_MIN_MS = 2000;
    const CONTACT_SUCCESS_VISIBLE_MS = 2000;

    const isValid = useMemo(() => {
        const trimmedEmail = email.trim();
        const looksLikeEmail = /.+@.+\..+/.test(trimmedEmail);
        // DDD + number (10 or 11 digits; WhatsApp usually 11). Em /es: formato internacional, 8 a 15 dígitos.
        const telefoneOk = idioma === "es" ? telDigits.length >= 8 : telDigits.trim().length >= 10;
        return name.trim().length > 1 && looksLikeEmail && telefoneOk && motivo.length > 0
            && estado.trim().length > 1 && cidade.trim().length > 1 && agreed;
    }, [name, email, telDigits, motivo, estado, cidade, agreed, idioma]);

    const lockBodyScroll = useCallback(() => {
        if (typeof document === "undefined") return;
        document.body.style.overflow = "hidden";
    }, []);

    const unlockBodyScroll = useCallback(() => {
        if (typeof document === "undefined") return;
        document.body.style.overflow = "";
    }, []);

    const open = useCallback(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (dialog.open) return;
        markFormOpened();
        lockBodyScroll();
        dialog.showModal();
        trackView();
    }, [lockBodyScroll]);

    const close = useCallback(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (!dialog.open) return;
        dialog.close();
        unlockBodyScroll();

        setSubmitState("form");
        setSubmitError(null);
        resetTracker();
    }, [unlockBodyScroll, resetTracker]);

    useEffect(() => {
        const dialog = dialogRef.current;
        const handleOpenEvent = (e: Event) => {
            const source = (e as CustomEvent<ContactConversionSource | undefined>).detail ?? null;
            setConversionSource(source);
            // motivo pré-marcado: o que o botão mandou ou, se não mandou, o da página atual
            const sugerido = source?.motivo || motivoPelaPagina(source?.page || window.location.pathname);
            if (sugerido) setMotivo(sugerido);
            open();
        };
        const handleDialogClose = () => unlockBodyScroll();

        window.addEventListener(OPEN_EVENT, handleOpenEvent);
        dialog?.addEventListener("close", handleDialogClose);
        dialog?.addEventListener("cancel", handleDialogClose);
        return () => {
            window.removeEventListener(OPEN_EVENT, handleOpenEvent);
            dialog?.removeEventListener("close", handleDialogClose);
            dialog?.removeEventListener("cancel", handleDialogClose);
        };
    }, [open, unlockBodyScroll]);

    return (
        <Container
            ref={dialogRef}
            aria-labelledby="contact-form-title"
            aria-describedby="contact-form-description"
            onClick={(e) => {
                if (e.target === dialogRef.current) close();
            }}
        >
            <div
                className="close"
                role="button"
                tabIndex={0}
                aria-label={t("Fechar")}
                onClick={(e) => {
                    e.stopPropagation();
                    close();
                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        close();
                    }
                }}
            >
                <XIcon />
            </div>
            <form
                id="contactForm"
                onSubmit={async (e) => {
                    e.preventDefault();

                    if (submitState === "loading") return;

                    if (!isValid) {
                        setSubmitError(t("Preencha todos os campos e aceite a política."));
                        setSubmitState("error");
                        return;
                    }

                    setSubmitError(null);
                    setSubmitState("loading");
                    const startedAt = performance.now();

                    try {
                        const isWhatsApp = !!conversionSource?.whatsappUrl;
                        const payload = buildFormPayload({
                            formTag: isWhatsApp ? "CLICK WHATSAPP" : "CONTATO",
                            formName: isWhatsApp
                                ? "Click WhatsApp"
                                : conversionSource
                                    ? `Contato - ${conversionSource.section ?? conversionSource.buttonId}`
                                    : "Contato",
                            name: name.trim(),
                            email: email.trim(),
                            phone: telDigits,
                            extra: {
                                button_id: conversionSource?.buttonId ?? "",
                                button_label: conversionSource?.label ?? "",
                                button_page: conversionSource?.page ?? "",
                                button_section: conversionSource?.section ?? "",
                                motivo,
                                estado: estado.trim(),
                                cidade: cidade.trim(),
                                // Número internacional: o builder assume +55, então os mesmos campos vão com o número como foi digitado
                                ...(idioma === "es" ? { phone_raw: telDigits, phone_e164: `+${telDigits}` } : {}),
                                ...(isWhatsApp ? {
                                    click_url: conversionSource!.whatsappUrl,
                                    click_label: conversionSource?.label || "WhatsApp",
                                    click_type: "whatsapp",
                                } : {}),
                            },
                        });

                        await submitToWebhook(payload);
                        trackSubmit();

                        const elapsed = performance.now() - startedAt;
                        const remaining = Math.max(0, CONTACT_LOADING_MIN_MS - elapsed);
                        if (remaining > 0) {
                            await new Promise((r) => setTimeout(r, remaining));
                        }

                        // o WhatsApp já abre com nome, cidade/estado e motivo na mensagem
                        const whatsappRedirect = conversionSource?.whatsappUrl
                            ? whatsComMensagem(conversionSource.whatsappUrl, dadosDoLead(idioma, { nome: name, cidade, estado, motivo: idioma === "es" ? t(motivo) : motivo }), "acrescentar")
                            : "";

                        if (!whatsappRedirect) {
                            // Cadastro normal: redireciona para a página de obrigado
                            // preservando os UTMs/click IDs persistidos.
                            const persisted = getAttribution();
                            const dest = new URL(rota("/obrigado/"), window.location.origin);
                            for (const [k, v] of Object.entries(persisted)) {
                                if (typeof v === "string" && v) dest.searchParams.set(k, v);
                            }
                            window.location.assign(dest.toString());
                            return;
                        }

                        // Veio de um clique em WhatsApp: mostra sucesso e abre o WhatsApp.
                        setSubmitState("success");
                        await new Promise((r) => setTimeout(r, CONTACT_SUCCESS_VISIBLE_MS));

                        setName("");
                        setEmail("");
                        setTelDigits("");
                        setMotivo("");
                        setEstado("");
                        setCidade("");
                        setAgreed(false);
                        close();

                        window.open(whatsappRedirect, "_blank", "noopener,noreferrer");
                    } catch (err) {
                        const message = err instanceof Error && idioma !== "es" ? err.message : t("Não foi possível enviar. Tente novamente.");
                        setSubmitError(message);
                        setSubmitState("error");
                    }
                }}
            >
                {/* topo cinza com símbolos da Fast (fica visível também durante o envio) */}
                <header className="form__faixa">
                    <img className="form__faixa-deco form__faixa-deco--esq" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" />
                    <img className="form__faixa-deco form__faixa-deco--dir" src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" />
                    <span className="form__rotulo-faixa">
                        <img src="/icon-fast-sistemas-construtivos.svg" alt="" aria-hidden="true" width={16} height={16} />
                        {t("Atendimento Fast")}
                    </span>
                    <Text as="h1" className="form__title" id="contact-form-title">
                        {t("Fale com a gente pelo WhatsApp")}
                    </Text>
                </header>

                <div className="form__corpo">
                <AnimatePresence mode="wait" initial={false}>
                    {submitState === "form" ? (
                        <motion.div
                            key="form"
                            className="form__step"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                        >
                            <p className="sr-only" id="contact-form-description">
                                {t("Preencha o formulário com seu nome, e-mail, WhatsApp, motivo do contato e cidade para falar com a gente.")}
                            </p>

                            <div className="form__campos" role="group" aria-label={t("Campos do formulário")}>
                                <div className="form__campo">
                                <span className="form__legenda" aria-hidden="true">{t("Nome completo")}</span>
                                <Input
                                    className="form__input"
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder={t("Digite seu nome")}
                                    icon={User}
                                    value={name}
                                    onChange={(e) => { trackStart(); setName(e.currentTarget.value); }}
                                    aria-label={t("Seu nome completo")}
                                    aria-required="true"
                                />
                                </div>
                                <div className="form__campo">
                                <span className="form__legenda" aria-hidden="true">{t("E-mail")}</span>
                                <Input
                                    className="form__input"
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder={t("voce@exemplo.com")}
                                    icon={EnvelopeIcon}
                                    value={email}
                                    onChange={(e) => { trackStart(); setEmail(e.currentTarget.value); }}
                                    aria-label={t("Seu melhor e-mail")}
                                    aria-required="true"
                                />
                                </div>
                                <div className="form__campo">
                                <span className="form__legenda" aria-hidden="true">WhatsApp</span>
                                <Input
                                    className="form__input"
                                    type="tel"
                                    id="tel"
                                    name="tel"
                                    placeholder={t("(21) 98765-4321")}
                                    icon={PhoneCallIcon}
                                    inputMode={idioma === "es" ? "tel" : "numeric"}
                                    autoComplete="tel"
                                    value={idioma === "es" ? (telDigits ? `+${telDigits}` : "") : formatBrPhoneWithFixedCountry(telDigits)}
                                    onChange={(e) => {
                                        trackStart();
                                        const nextDigits = idioma === "es"
                                            ? e.currentTarget.value.replace(/\D/g, "").slice(0, 15)
                                            : e.currentTarget.value.replace(/\D/g, "").replace(/^55/, "").slice(0, 11);
                                        setTelDigits(nextDigits);
                                    }}
                                    aria-label={t("Seu número de WhatsApp com DDD")}
                                    aria-required="true"
                                />
                                </div>
                                <div className="form__campo">
                                <span className="form__legenda" aria-hidden="true">{t("Motivo do contato")}</span>
                                <label className="form__select">
                                    <select
                                        id="contato-motivo"
                                        name="motivo"
                                        aria-label={t("Motivo do contato")}
                                        aria-required="true"
                                        value={motivo}
                                        className={motivo ? "is-selected" : ""}
                                        onChange={(e) => { trackStart(); setMotivo(e.currentTarget.value); }}
                                    >
                                        <option value="">{t("Selecione o motivo")}</option>
                                        {MOTIVOS_CONTATO.map((m) => <option key={m.id} value={m.valor}>{t(m.valor)}</option>)}
                                    </select>
                                    <CaretDownIcon className="form__select-seta" aria-hidden="true" />
                                </label>
                                </div>
                                <div className={`form__linha ${idioma === "es" ? "form__linha--meio" : ""}`}>
                                <div className="form__campo form__campo--estado">
                                <span className="form__legenda" aria-hidden="true">{t("Estado")}</span>
                                {idioma === "es" ? (
                                    <Input
                                        className="form__input"
                                        type="text"
                                        id="contato-estado"
                                        name="estado"
                                        placeholder={t("Sua região")}
                                        autoComplete="address-level1"
                                        value={estado}
                                        onChange={(e) => { trackStart(); setEstado(e.currentTarget.value); }}
                                        aria-label={t("Estado")}
                                        aria-required="true"
                                    />
                                ) : (
                                    <label className="form__select">
                                        <select
                                            id="contato-estado"
                                            name="estado"
                                            aria-label={t("Estado")}
                                            aria-required="true"
                                            value={estado}
                                            className={estado ? "is-selected" : ""}
                                            onChange={(e) => { trackStart(); setEstado(e.currentTarget.value); }}
                                        >
                                            <option value="">UF</option>
                                            {ESTADOS_BR.map((uf) => <option key={uf} value={uf}>{uf}</option>)}
                                        </select>
                                        <CaretDownIcon className="form__select-seta" aria-hidden="true" />
                                    </label>
                                )}
                                </div>
                                <div className="form__campo">
                                <span className="form__legenda" aria-hidden="true">{t("Cidade")}</span>
                                <Input
                                    className="form__input"
                                    type="text"
                                    id="contato-cidade"
                                    name="cidade"
                                    placeholder={t("Sua cidade")}
                                    autoComplete="address-level2"
                                    value={cidade}
                                    onChange={(e) => { trackStart(); setCidade(e.currentTarget.value); }}
                                    aria-label={t("Cidade")}
                                    aria-required="true"
                                />
                                </div>
                                </div>
                            </div>

                            <div className="form__privacy-policy">
                                <AnimatedCheckbox
                                    checked={agreed}
                                    onChange={setAgreed}
                                    id="privacy_policy_agreement"
                                    required
                                    ariaDescribedBy="privacy-policy-text"
                                />
                                <Text as="p" id="privacy-policy-text">
                                    <label htmlFor="privacy_policy_agreement">
                                        {t("Ao selecionar esse campo, você declara que concorda com a nossa ")}<a href="/politicas/privacidade" hrefLang={hrefLangPt}>{t("política de privacidade")}</a>{t(" e")}{" "}
                                        <a href="/politicas/termos" hrefLang={hrefLangPt}>{t("termos de uso")}</a>.
                                    </label>
                                </Text>
                            </div>

                            <div className="form__buttons">
                                <Button
                                    type="submit"
                                    id="submit_contact_form"
                                    variant="contact"
                                    aria-disabled={!isValid}
                                    onClick={(e) => {
                                        if (!isValid) {
                                            e.preventDefault();
                                        }
                                    }}
                                >
                                    {t("Ir para o WhatsApp")}
                                    <WhatsAppIcon className="fast-contact-icon" />
                                </Button>
                            </div>
                        </motion.div>
                    ) : null}

                    {submitState === "loading" ? (
                        <motion.div
                            key="loading"
                            className="form__feedback"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                        >
                            <div className="feedback__icon" aria-hidden="true">
                                <span className="feedback__spinner" />
                            </div>
                            <Text as="p" className="feedback__text">{t("2 segundos, estamos validando")}<br />{t("suas informações")}</Text>
                        </motion.div>
                    ) : null}

                    {submitState === "success" ? (
                        <motion.div
                            key="success"
                            className="form__feedback"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                        >
                            <div className="feedback__icon" aria-hidden="true">
                                <CheckIcon weight="bold" />
                            </div>
                            <Text as="p" className="feedback__text">{t("Enviado com sucesso!")}</Text>
                        </motion.div>
                    ) : null}

                    {submitState === "error" ? (
                        <motion.div
                            key="error"
                            className="form__feedback"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                        >
                            <div className="feedback__icon" aria-hidden="true">
                                <XIcon />
                            </div>
                            <Text as="p" className="feedback__text">{submitError ?? t("Não foi possível enviar. Tente novamente.")}</Text>
                            <div className="form__buttons">
                                <Button type="button" variant="solid" onClick={() => setSubmitState("form")}>{t("Tentar novamente")}</Button>
                            </div>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
                </div>
            </form>
        </Container>
    );
}
