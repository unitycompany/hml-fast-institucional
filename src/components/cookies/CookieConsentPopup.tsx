"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import styled from "@emotion/styled";
import Link from "next/link";
import UiButton from "@/components/ui/Button";
import { promoteAttributionToLocal } from "@/utils/attribution";
import { useIdioma } from "@/i18n/useIdioma";

export type CookieConsentChoice = "accepted" | "rejected";

const GTM_ID = "GTM-M2BPC3G";
const STORAGE_KEY = "cookie_consent_choice";
const REJECT_AT_KEY = "cookie_consent_rejected_at";
const REJECT_TTL_MS = 6 * 30 * 24 * 60 * 60 * 1000; // recusa lembrada por ~6 meses; depois pergunta de novo

// ────────────────────────────────────────────────────────
// GTM helpers
// ────────────────────────────────────────────────────────

/** Injeta o GTM apenas uma vez */
function loadGTM() {
	if (typeof window === "undefined") return;

	// Evita carregar duas vezes
	if ((window as unknown as Record<string, unknown>).__gtm_loaded) return;
	(window as unknown as Record<string, unknown>).__gtm_loaded = true;

	// dataLayer já pode existir (nosso trackClickLink usa)
	const w = window as unknown as { dataLayer: Record<string, unknown>[] };
	w.dataLayer = w.dataLayer || [];
	w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
	document.head.appendChild(script);

	// noscript iframe (acessibilidade)
	const noscript = document.createElement("noscript");
	const iframe = document.createElement("iframe");
	iframe.src = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`;
	iframe.height = "0";
	iframe.width = "0";
	iframe.style.display = "none";
	iframe.style.visibility = "hidden";
	noscript.appendChild(iframe);
	document.body.insertBefore(noscript, document.body.firstChild);
}

/** Sinaliza ao GTM/GA que o consentimento foi dado */
function grantConsent() {
	if (typeof window === "undefined") return;
	const w = window as unknown as { dataLayer: Record<string, unknown>[] };
	w.dataLayer = w.dataLayer || [];
	w.dataLayer.push({
		event: "consent_update",
		consent: {
			ad_storage: "granted",
			analytics_storage: "granted",
			ad_user_data: "granted",
			ad_personalization: "granted",
		},
	});
}

/** Sinaliza ao GTM/GA que o consentimento foi negado */
function denyConsent() {
	if (typeof window === "undefined") return;
	const w = window as unknown as { dataLayer: Record<string, unknown>[] };
	w.dataLayer = w.dataLayer || [];
	w.dataLayer.push({
		event: "consent_update",
		consent: {
			ad_storage: "denied",
			analytics_storage: "denied",
			ad_user_data: "denied",
			ad_personalization: "denied",
		},
	});
}

/** Define o consent mode padrão como "denied" (antes do GTM carregar) */
function setDefaultConsent() {
	if (typeof window === "undefined") return;
	const w = window as unknown as { dataLayer: Record<string, unknown>[] };
	w.dataLayer = w.dataLayer || [];
	w.dataLayer.push({
		/* eslint-disable @typescript-eslint/no-explicit-any */
		event: "consent_default" as any,
		consent: {
			ad_storage: "denied",
			analytics_storage: "denied",
			ad_user_data: "denied",
			ad_personalization: "denied",
			wait_for_update: 500,
		},
	});
}

// ────────────────────────────────────────────────────────
// Leitura imediata (antes do React montar)
// ────────────────────────────────────────────────────────

function getStoredChoice(): CookieConsentChoice | null {
	if (typeof window === "undefined") return null;
	try {
		// Aceitou → permanente (localStorage)
		const ls = window.localStorage.getItem(STORAGE_KEY);
		if (ls === "accepted") return "accepted";

		// Recusou → lembrado por ~6 meses; depois disso volta a perguntar (sem consent fatigue)
		if (ls === "rejected") {
			const at = Number(window.localStorage.getItem(REJECT_AT_KEY) || 0);
			if (at && Date.now() - at < REJECT_TTL_MS) return "rejected";
			// expirou: limpa e pergunta de novo
			window.localStorage.removeItem(STORAGE_KEY);
			window.localStorage.removeItem(REJECT_AT_KEY);
		}

		// Retrocompat: recusa antiga gravada só na sessão
		const ss = window.sessionStorage.getItem(STORAGE_KEY);
		if (ss === "rejected") return "rejected";
	} catch { /* private mode */ }
	return null;
}

const Backdrop = styled.div`
	position: fixed;
	inset: 0;
	z-index: 3000;
`;

const Modal = styled.div`
	position: fixed;
	left: 50%;
    bottom: 18px;
	transform: translate(-50%, 0);
	z-index: 3001;
    max-width: 820px;
	background: var(--color-bg);
	border: 6px solid var(--color-gray-surface);
	border-radius: 24px;
    

	padding: 24px 24px;

	@media (max-width: 768px) {
		padding: 22px 22px;
		border-radius: 28px;
        width: calc(100% - 18px);
	}
`;

const Title = styled.h2`
	font-size: 24px;
	line-height: 1.05;
	letter-spacing: -2px;
	font-family: var(--font-body);
	color: var(--color-dark);
	font-weight: 500;

	@media (max-width: 768px) {
		font-size: 22px;
		letter-spacing: -1.2px;
	}
`;

const Description = styled.p`
	margin-top: 18px;
	max-width: 62ch;
	font-size: 16px;
	line-height: 1.15;
	font-family: var(--font-display);
	color: var(--color-muted);
	font-weight: 400;

	@media (max-width: 768px) {
		font-size: 14px;
	}
`;

const Actions = styled.div`
	margin-top: 26px;
	display: flex;
	align-items: center;
	gap: 8px;
	flex-wrap: wrap;

    @media (max-width: 768px) {
        margin-top: 18px;
    }
`;

const AcceptButton = styled(UiButton)`
  --btn-color: var(--color-dark);
  --btn-on: var(--color-bg);

  @media (max-width: 768px) {
    font-size: 16px;
  } 
`;

const RejectButton = styled(UiButton)`
  --btn-color: var(--color-dark);
  --btn-on: var(--color-bg);

  @media (max-width: 768px) {
    font-size: 16px;
  } 
`;

const FooterNote = styled.p`
	margin-top: 22px;
	font-size: 14px;
	line-height: 1.15;
	font-family: var(--font-alt);
	color: var(--color-muted);

    @media (max-width: 768px) {
        font-size: 12px;
    }

	& a {
		color: var(--color-dark);
		text-decoration: underline;
		font-weight: 600;

		&:hover {
			color: var(--color-link);
		}
	}
`;

export default function CookieConsentPopup() {
	const { t, idioma } = useIdioma();
	const hrefLangPt = idioma === "es" ? "pt-BR" : undefined;
	const [mounted, setMounted] = useState(false);
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	// Na montagem: se já aceitou → carrega GTM; se ainda não decidiu → mostra popup
	useEffect(() => {
		if (!mounted) return;

		const stored = getStoredChoice();

		if (stored === "accepted") {
			// Já aceitou antes: carrega tudo silenciosamente
			setDefaultConsent();
			loadGTM();
			grantConsent();
			return;
		}

		if (stored === "rejected") {
			// Já recusou: só sinaliza deny (não carrega GTM)
			setDefaultConsent();
			denyConsent();
			return;
		}

		// Nenhuma escolha ainda: define consent padrão como denied e mostra popup
		setDefaultConsent();
		setIsOpen(true);
	}, [mounted]);

	useEffect(() => {
		if (!isOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				// For LGPD we keep escape as "close" without consent, but in debug we still allow dismiss.
				setIsOpen(false);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [isOpen]);

	const choose = useCallback(
		(choice: CookieConsentChoice) => {
			try {
				if (choice === "accepted") {
					// Permanente: nunca mais mostra
					window.localStorage.setItem(STORAGE_KEY, choice);
					window.localStorage.removeItem(REJECT_AT_KEY);
				} else {
					// Recusa lembrada por ~6 meses (depois pergunta de novo) — evita consent fatigue
					window.localStorage.setItem(STORAGE_KEY, choice);
					window.localStorage.setItem(REJECT_AT_KEY, String(Date.now()));
				}
			} catch {
				// ignore storage errors (private mode, blocked storage, etc.)
			}

			if (choice === "accepted") {
				loadGTM();
				grantConsent();
				// Consentiu: migra a atribuição efêmera (sessionStorage) pra localStorage,
				// pra valer cross-sessão a partir daqui.
				promoteAttributionToLocal();
			} else {
				denyConsent();
			}

			setIsOpen(false);
		},
		[]
	);

	const portalTarget = useMemo(() => {
		if (typeof document === "undefined") return null;
		return document.body;
	}, []);

	if (!mounted || !portalTarget || !isOpen) return null;

	return createPortal(
		<>
			<Backdrop onClick={() => setIsOpen(false)} aria-hidden="true" />
			<Modal
				role="dialog"
				aria-modal="true"
				aria-labelledby="cookie-consent-title"
				aria-describedby="cookie-consent-description"
				onClick={(e) => e.stopPropagation()}
			>
				<Title id="cookie-consent-title">{t("Consentimento de Cookies")}</Title>
				<Description id="cookie-consent-description">
					{t("Usamos cookies para melhorar sua experiência. Cookies essenciais são necessários para o funcionamento. Os demais (ex.: estatística e marketing) só serão ativados com seu consentimento.")}
				</Description>

				<Actions role="group" aria-label={t("Opções de consentimento")}>
					<AcceptButton 
						type="button" 
						variant="solid" 
						onClick={() => choose("accepted")}
						aria-label={t("Aceitar todos os cookies")}
					>
						{t("Aceitar")}
					</AcceptButton>
					<RejectButton 
						type="button" 
						variant="outline" 
						onClick={() => choose("rejected")}
						aria-label={t("Recusar cookies não essenciais")}
					>
						{t("Recusar")}
					</RejectButton>
				</Actions>

				<FooterNote>
					{t("* Em caso de dúvidas, consulte nossa ")}<Link href="/politicas/privacidade" hrefLang={hrefLangPt}>{t("Política de Privacidade")} </Link>
					{t("e a ")}<Link href="/politicas/cookies" hrefLang={hrefLangPt}> {t("Política de Cookies")}</Link>.
				</FooterNote>
			</Modal>
		</>,
		portalTarget
	);
}
