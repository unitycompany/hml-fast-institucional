"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { trackClickLink } from "@/utils/webhook";
import { captureAttribution, captureLanding, getAttribution, hasAnyOriginParam } from "@/utils/attribution";
import { trackCta, wasCtaJustTracked } from "@/utils/cta";
import { openContactConversionPopup } from "@/components/forms/ContactConversionFormPopup";

type PersistedParams = Record<string, string>;

function isHttpUrl(url: URL) {
  return url.protocol === "http:" || url.protocol === "https:";
}

function isExternal(url: URL) {
  return isHttpUrl(url) && url.host !== window.location.host;
}

/**
 * Regra "tudo ou nada": se o destino já tem QUALQUER parâmetro de origem, não mexe;
 * senão, aplica a atribuição salva completa. Nunca mistura duas campanhas.
 */
function applyAttribution(url: URL, persisted: PersistedParams): boolean {
  if (!Object.keys(persisted).length) return false;
  if (hasAnyOriginParam(url.searchParams)) return false;
  for (const [key, value] of Object.entries(persisted)) {
    url.searchParams.set(key, value);
  }
  return true;
}

// Só links para OUTROS domínios recebem a atribuição. Links internos ficam limpos:
// os formulários leem a origem do storage, e UTM em página interna distorce o GA4.
function updateAnchorHref(anchor: HTMLAnchorElement, persisted: PersistedParams) {
  const rawHref = anchor.getAttribute("href");
  if (!rawHref || rawHref.startsWith("#")) return;
  if (anchor.hasAttribute("data-no-utm")) return; // opt-out

  let url: URL;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return;
  }
  if (!isExternal(url)) return;

  if (applyAttribution(url, persisted)) anchor.href = url.toString();
}

export interface OpenWithUtmCta {
  /** Identificador do botão no GTM (ex: "fidelidade_hero_cadastro") */
  id?: string;
  /** Seção/local do botão (ex: "hero") */
  local?: string;
  /** Texto visível do botão */
  label?: string;
}

/**
 * Abre uma URL em `window.open` com a atribuição original (só para outros domínios)
 * e registra o `cta_click`. Use no lugar de `window.open` direto.
 */
export function openWithUtm(
  url: string,
  target: string = "_blank",
  features?: string,
  cta?: OpenWithUtmCta,
) {
  if (typeof window === "undefined") return;

  // ── WhatsApp abre o formulário antes; telefone vai para o dataLayer ──
  try {
    if (url.includes("wa.me") || url.includes("api.whatsapp")) {
      openContactConversionPopup({
        buttonId: cta?.id || "whatsapp_link",
        label: cta?.label || "WhatsApp",
        section: cta?.local,
        page: window.location.pathname,
        whatsappUrl: url,
      });
      return;
    } else if (url.startsWith("tel:")) {
      trackClickLink(url, cta?.label || "Telefone", "phone");
    }
  } catch {
    // silencioso
  }

  try {
    const parsed = new URL(url, window.location.href);
    if (isExternal(parsed) && applyAttribution(parsed, getAttribution())) {
      url = parsed.toString();
    }
  } catch {
    // URL inválida — abre como está
  }

  if (!url.startsWith("tel:")) {
    trackCta(
      cta?.id || `link_${safeId(url)}`,
      url,
      cta?.local || window.location.pathname,
      cta?.label || "",
    );
  }

  window.open(url, target, features);
}

function safeId(url: string): string {
  try {
    const u = new URL(url, window.location.href);
    return (u.host + u.pathname).replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "").slice(0, 60);
  } catch {
    return "desconhecido";
  }
}

export default function UtmPersist() {
  const searchParams = useSearchParams();

  // 1) Em cada visita/navegação, capta a origem (last-paid-click) e a página de entrada da sessão.
  //    A barra de endereço NÃO é mais reescrita: UTM/gclid em páginas internas distorcia o GA4
  //    e fazia links copiados/compartilhados carregarem o clique pago de outra pessoa.
  useEffect(() => {
    captureLanding();
    captureAttribution();
  }, [searchParams]);

  // 2) Antes da navegação: aplica a atribuição em links de saída e trata WhatsApp/telefone.
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor || anchor.download) return;

      updateAnchorHref(anchor, getAttribution());

      try {
        const href = anchor.href;
        if (!href) return;

        if (href.includes("wa.me") || href.includes("api.whatsapp")) {
          event.preventDefault();
          event.stopPropagation();
          const label = anchor.textContent?.trim() || anchor.getAttribute("aria-label") || "WhatsApp";
          openContactConversionPopup({
            buttonId: anchor.id || "whatsapp_link",
            label,
            page: window.location.pathname,
            whatsappUrl: href,
          });
          return;
        } else if (href.startsWith("tel:")) {
          const label = anchor.textContent?.trim() || anchor.getAttribute("aria-label") || "Telefone";
          trackClickLink(href, label, "phone");
        }
      } catch {
        // silencioso — tracking não deve impedir a navegação
      }
    };

    document.addEventListener("click", handler, { capture: true });
    return () => document.removeEventListener("click", handler, { capture: true });
  }, []);

  // 3) Rede de segurança para cliques de saída: qualquer <a> para outro domínio que o
  //    componente não rastreou gera um cta_click genérico. Roda na fase de bolha do
  //    document, depois dos onClick do React — se o componente já rastreou, não duplica.
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a") as HTMLAnchorElement | null;
      if (!anchor || !anchor.href || anchor.hasAttribute("data-no-track")) return;
      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (!isExternal(url)) return;
      if (url.hostname.includes("wa.me") || url.hostname.includes("whatsapp")) return;
      if (wasCtaJustTracked(url.toString())) return;

      const label = (anchor.textContent || anchor.getAttribute("aria-label") || "").trim().slice(0, 80);
      const section = anchor.closest("footer") ? "footer" : anchor.closest("header") ? "header" : "conteudo";
      trackCta(anchor.id || `saida_${safeId(url.toString())}`, url.toString(), section, label);
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return null;
}
