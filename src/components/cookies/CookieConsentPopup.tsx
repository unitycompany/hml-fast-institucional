"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import styled from "@emotion/styled";
import Link from "next/link";
import UiButton from "@/components/ui/Button";
import { promoteAttributionToLocal } from "@/utils/attribution";
import { useIdioma } from "@/i18n/useIdioma";
import { CONSENT_STORAGE_KEY, loadGTM, updateConsent } from "@/utils/gtm";

export type CookieConsentChoice = "accepted" | "rejected";

// GTM e Consent Mode ficam em src/utils/gtm.ts (instalado no <head> de todas as páginas pelo layout raiz).
const STORAGE_KEY = CONSENT_STORAGE_KEY;
const REJECT_AT_KEY = "cookie_consent_rejected_at";
const REJECT_TTL_MS = 6 * 30 * 24 * 60 * 60 * 1000; // recusa lembrada por ~6 meses; depois pergunta de novo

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

	// Na montagem: o consentimento padrão ("denied") e o GTM de quem já aceitou já foram
	// tratados no <head> (src/utils/gtm.ts). Aqui só decide se o popup aparece.
	useEffect(() => {
		if (!mounted) return;

		const stored = getStoredChoice();

		if (stored === "accepted") {
			loadGTM(); // garantia: não faz nada se o <head> já carregou
			return;
		}

		if (stored === "rejected") return; // recusou: GTM não carrega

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
				updateConsent("granted"); // antes do gtm.js: as tags já nascem com consentimento
				loadGTM();
				// Consentiu: migra a atribuição efêmera (sessionStorage) pra localStorage,
				// pra valer cross-sessão a partir daqui.
				promoteAttributionToLocal();
			} else {
				updateConsent("denied");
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
