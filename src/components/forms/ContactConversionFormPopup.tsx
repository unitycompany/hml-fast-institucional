"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Text from "../ui/Text";
import Input from "./Input";
import { CheckIcon, EnvelopeIcon, PhoneCallIcon, User, XIcon } from "@phosphor-icons/react/dist/ssr";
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
}

export function openContactConversionPopup(source?: ContactConversionSource) {
    // Ponto único de rastreamento de "botão que abre formulário" (cta_click).
    // Quem chama esta função não precisa chamar trackCta — evita evento duplicado.
    trackCta(
        source?.buttonId || "contact_form",
        source?.whatsappUrl || "#form-contato",
        source?.section || source?.page || window.location.pathname,
        source?.label || "",
    );
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: source }));
}

const Container = styled.dialog`
    display: none;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    border: none;
    background-color: transparent;
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 999;

    &[open] {
        display: flex;
    }

    &::backdrop {
        background: rgba(0, 0, 0, 0.2);
    }

    & .close {
        position: absolute;
        top: 28px;
        right: 28px;
        cursor: pointer;
        padding: 6px;
        border: 4px solid var(--color-gray-surface);
        border-radius: 99px;
        display: flex;
        align-items: center;
        justify-content: center;

        @media (max-width: 768px) {
            top: 28px;
            right: 28px;
        }

        & svg {
            width: 14px;
            height: 14px;
        }
    }

    & > form {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        gap: 32px;
        width: min(420px, calc(100vw - 48px));
        max-width: 420px;
        min-height: min(420px, calc(100vh - 160px));
        padding: 24px;
        border-radius: 32px;
        background-color: var(--color-bg);
        border: 6px solid var(--color-gray-surface);

        @media (max-width: 768px) {
            padding: 22px;
            gap: 14px!important;
            min-height: auto;
        }

        & .form__step {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            gap: 32px;

            @media (max-width: 768px) {
                gap: 26px!important;
            }
        }

        & .form__title {
            font-size: 28px;
            line-height: 100%;
            font-weight: 500;
            letter-spacing: -1px;
            color: var(--color-dark);
            font-family: var(--font-display);

            @media (max-width: 768px) {
                font-size: 24px;
                margin-bottom: 8px;
            }
        }

        & > [role="group"],
        & .form__step > [role="group"] {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            flex-direction: column;

            & .form__input {
                width: 100%;

                & > input {
                    &::placeholder {
                        font-size: 16px;
                        font-weight: 300;
                        line-height: 1;
                    }
                }
            }
        }

        & > div,
        & .form__step > div {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: flex-start;
        }

        & .form__privacy-policy {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            gap: 8px;



            & > p {
                font-size: 12px;
                line-height: 120%;
                font-weight: 300;
                letter-spacing: -0.5px;
                color: var(--color-muted);

                & label > a {
                    color: var(--color-dark);
                    font-weight: 500 !important;

                    &:hover {
                        color: var(--color-link);
                    }
                }
            }
        }

        & .form__buttons {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            width: 100%;

            & #submit_contact_form {
                width: 100%;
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
                border-top-color: var(--color-dark);
                animation: spin 0.9s linear infinite;
            }

            & .feedback__text {
                font-size: 14px;
                line-height: 1.2;
                font-weight: 300;
                letter-spacing: -0.4px;
                color: var(--color-muted);
                font-family: var(--font-alt);
            }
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
    const [conversionSource, setConversionSource] = useState<ContactConversionSource | null>(null);
    const { trackView, trackStart, trackSubmit, reset: resetTracker } = useFormTracker("contato");

    const CONTACT_LOADING_MIN_MS = 2000;
    const CONTACT_SUCCESS_VISIBLE_MS = 2000;

    const isValid = useMemo(() => {
        const trimmedEmail = email.trim();
        const looksLikeEmail = /.+@.+\..+/.test(trimmedEmail);
        // DDD + number (10 or 11 digits; WhatsApp usually 11). Em /es: formato internacional, 8 a 15 dígitos.
        const telefoneOk = idioma === "es" ? telDigits.length >= 8 : telDigits.trim().length >= 10;
        return name.trim().length > 1 && looksLikeEmail && telefoneOk && agreed;
    }, [name, email, telDigits, agreed, idioma]);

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
                        setSubmitError(t("Verifique nome, e-mail e WhatsApp."));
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

                        const whatsappRedirect = conversionSource?.whatsappUrl;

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
                            <Text as="h1" className="form__title" id="contact-form-title">
                                {t(conversionSource?.whatsappUrl ? "Antes de ir para o WhatsApp..." : "Entrar em contato")}
                            </Text>
                            <p className="sr-only" id="contact-form-description">
                                {t("Preencha o formulário com seu nome, e-mail e WhatsApp para entrar em contato conosco.")}
                            </p>

                            <div role="group" aria-label={t("Campos do formulário")}>
                                <Input
                                    className="form__input"
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder={t("Digite seu nome...")}
                                    icon={User}
                                    value={name}
                                    onChange={(e) => { trackStart(); setName(e.currentTarget.value); }}
                                    aria-label={t("Seu nome completo")}
                                    aria-required="true"
                                />
                                <Input
                                    className="form__input"
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder={t("Qual seu melhor e-mail?")}
                                    icon={EnvelopeIcon}
                                    value={email}
                                    onChange={(e) => { trackStart(); setEmail(e.currentTarget.value); }}
                                    aria-label={t("Seu melhor e-mail")}
                                    aria-required="true"
                                />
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
                                    aria-disabled={!isValid}
                                    onClick={(e) => {
                                        if (!isValid) {
                                            e.preventDefault();
                                        }
                                    }}
                                >
                                    {t(conversionSource?.whatsappUrl ? "Ir para o WhatsApp" : "Enviar formulário")}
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
                            <div className="form__buttons" style={{ justifyContent: "center", marginTop: 8 }}>
                                <Button type="button" variant="solid" onClick={() => setSubmitState("form")}>{t("Tentar novamente")}</Button>
                            </div>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </form>
        </Container>
    );
}
