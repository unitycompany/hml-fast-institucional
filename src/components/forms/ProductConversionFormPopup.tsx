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

export interface ProductInfo {
    productId: string;
    productName: string;
    productDescription: string;
    productImage?: string;
}

const OPEN_EVENT = "product-popup:open";

export function openProductConversionPopup(product: ProductInfo) {
    // Rastreamento centralizado do botão que abre o formulário de produto.
    trackCta(`produto_form_${product.productId}`, "#form-produto", "produto", product.productName);
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: product }));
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
        transition: transform 0.2s ease, background-color 0.2s ease;


        &:active {
            transform: scale(0.95);
        }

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
        border-radius: var(--radius-imagem);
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
            gap: 24px;

            @media (max-width: 768px) {
                gap: 20px!important;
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

        & .product-preview {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            background-color: var(--color-bg);
            border: 2px solid var(--color-gray-surface);
            border-radius: 24px;

            &__image {
                width: 60px;
                height: 60px;
                object-fit: contain;
                object-position: center;
                border-radius: 8px;
                flex-shrink: 0;
            }

            &__info {
                display: flex;
                flex-direction: column;
                gap: 4px;
                min-width: 0;
            }

            &__name {
                font-size: 14px;
                font-weight: 500;
                letter-spacing: -0.5px;
                color: var(--color-dark);
                font-family: var(--font-display);
                line-height: 1.2;
            }

            &__description {
                font-size: 12px;
                font-weight: 400;
                letter-spacing: -0.3px;
                color: var(--color-muted);
                font-family: var(--font-body);
                line-height: 1.3;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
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

            & #submit_product_form {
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

function truncateDescription(text: string, maxLength: number = 60): string {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + "...";
}

export default function ProductConversionFormPopup() {
    const { t, rota, idioma } = useIdioma();
    const hrefLangPt = idioma === "es" ? "pt-BR" : undefined;
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const [submitState, setSubmitState] = useState<ContactSubmitState>("form");
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [telDigits, setTelDigits] = useState("");
    const [agreed, setAgreed] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<ProductInfo | null>(null);
    const { trackView, trackStart, trackSubmit, reset: resetTracker } = useFormTracker("produto");

    const CONTACT_LOADING_MIN_MS = 2000;

    const isValid = useMemo(() => {
        const trimmedEmail = email.trim();
        const looksLikeEmail = /.+@.+\..+/.test(trimmedEmail);
        // Em /es: formato internacional, 8 a 15 dígitos.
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

    const open = useCallback((product: ProductInfo) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (dialog.open) return;
        markFormOpened();
        setSelectedProduct(product);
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
            const customEvent = e as CustomEvent<ProductInfo>;
            if (customEvent.detail) {
                open(customEvent.detail);
            }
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
            id="productForm"
            aria-labelledby="product-form-title"
            aria-describedby="product-form-description"
            onClick={(e) => {
                if (e.target === dialogRef.current) close();
            }}
        >
            <motion.div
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
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <XIcon />
            </motion.div>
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
                        const payload = buildFormPayload({
                            formTag: "PRODUTO",
                            formName: selectedProduct
                                ? `Produto - ${selectedProduct.productName}`
                                : "Produto",
                            name: name.trim(),
                            email: email.trim(),
                            phone: telDigits,
                            extra: {
                                product_id: selectedProduct?.productId ?? "",
                                product_name: selectedProduct?.productName ?? "",
                                product_description: selectedProduct?.productDescription ?? "",
                                // Origem do botão (mesmo formato do formulário de contato)
                                button_id: selectedProduct ? `produto_form_${selectedProduct.productId}` : "produto_form",
                                button_label: selectedProduct?.productName ?? "",
                                button_page: window.location.pathname,
                                button_section: "produto",
                                // Número internacional: o builder assume +55, então os mesmos campos vão com o número como foi digitado
                                ...(idioma === "es" ? { phone_raw: telDigits, phone_e164: `+${telDigits}` } : {}),
                            },
                        });

                        await submitToWebhook(payload);
                        trackSubmit();

                        const elapsed = performance.now() - startedAt;
                        const remaining = Math.max(0, CONTACT_LOADING_MIN_MS - elapsed);
                        if (remaining > 0) {
                            await new Promise((r) => setTimeout(r, remaining));
                        }

                        // Redireciona para a página de obrigado preservando os UTMs/click IDs persistidos.
                        const persisted = getAttribution();
                        const dest = new URL(rota("/obrigado/"), window.location.origin);
                        for (const [k, v] of Object.entries(persisted)) {
                            if (typeof v === "string" && v) dest.searchParams.set(k, v);
                        }
                        window.location.assign(dest.toString());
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
                            <Text as="h1" className="form__title" id="product-form-title">{t("Tenho interesse")}</Text>
                            <p className="sr-only" id="product-form-description">
                                {t("Preencha o formulário para demonstrar interesse no produto selecionado.")}
                            </p>

                            {selectedProduct && (
                                <motion.div 
                                    className="product-preview"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.2, delay: 0.1 }}
                                >
                                    {selectedProduct.productImage && (
                                        <img 
                                            src={selectedProduct.productImage} 
                                            alt={t(selectedProduct.productName)}
                                            className="product-preview__image"
                                        />
                                    )}
                                    <div className="product-preview__info">
                                        <Text as="span" className="product-preview__name">
                                            {t(selectedProduct.productName)}
                                        </Text>
                                        <Text as="span" className="product-preview__description">
                                            {truncateDescription(t(selectedProduct.productDescription))}
                                        </Text>
                                    </div>
                                </motion.div>
                            )}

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
                                    id="privacy_policy_agreement_product"
                                    required
                                    ariaDescribedBy="privacy-policy-text-product"
                                />
                                <Text as="p" id="privacy-policy-text-product">
                                    <label htmlFor="privacy_policy_agreement_product">
                                        {t("Ao selecionar esse campo, você declara que concorda com a nossa ")}<a href="/politicas/privacidade" hrefLang={hrefLangPt}>{t("política de privacidade")}</a>{t(" e")}{" "}
                                        <a href="/politicas/termos" hrefLang={hrefLangPt}>{t("termos de uso")}</a>.
                                    </label>
                                </Text>
                            </div>

                            <div className="form__buttons">
                                <Button 
                                    type="submit" 
                                    id="submit_product_form" 
                                    aria-disabled={!isValid}
                                    onClick={(e) => {
                                        if (!isValid) {
                                            e.preventDefault();
                                        }
                                    }}
                                >
                                    {t("Enviar interesse")}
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
                            <Text as="p" className="feedback__text">{t("Enviado com sucesso!")}<br />{t("Em breve entraremos em contato.")}</Text>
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
