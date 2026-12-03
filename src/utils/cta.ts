/* Rastreamento de cliques em botões e links (menu, CTAs, cliques de saída).
   Gera o evento `cta_click` no dataLayer — crie no GTM um acionador
   "Evento personalizado = cta_click" e use as variáveis cta_id / cta_url / cta_local.
   As UTMs não são tocadas aqui: o UtmPersist já repassa a atribuição original
   sem sobrescrever o que existe no link.

   Nada de dado pessoal (nome, e-mail, telefone) entra no dataLayer. */

type DataLayerItem = Record<string, unknown>;

function pushDataLayer(item: DataLayerItem): void {
  try {
    const w = window as unknown as { dataLayer?: DataLayerItem[] };
    (w.dataLayer ??= []).push(item);
  } catch {
    // rastreamento nunca pode travar a navegação
  }
}

// Último cta_click enviado: evita evento duplicado quando o componente e o
// rastreador genérico de links de saída (UtmPersist) veem o mesmo clique.
let lastCta: { key: string; at: number } | null = null;
const DEDUPE_MS = 1000;

function ctaKey(url: string): string {
  try {
    const u = new URL(url, window.location.href);
    return u.origin + u.pathname;
  } catch {
    return url;
  }
}

/** true se um cta_click para este destino acabou de ser enviado. */
export function wasCtaJustTracked(url: string): boolean {
  if (!lastCta) return false;
  return lastCta.key === ctaKey(url) && Date.now() - lastCta.at < DEDUPE_MS;
}

export function trackCta(id: string, url: string, local: string, label = ""): void {
  if (typeof window === "undefined") return;
  if (wasCtaJustTracked(url)) return;
  lastCta = { key: ctaKey(url), at: Date.now() };

  let externo = false;
  try {
    const u = new URL(url, window.location.href);
    externo = /^https?:$/.test(u.protocol) && u.host !== window.location.host;
  } catch {
    /* URL não navegável (ex.: "#form") */
  }

  pushDataLayer({
    event: "cta_click",
    cta_id: id,
    cta_url: url,
    cta_local: local,
    cta_label: label,
    cta_externo: externo,
    page_url: window.location.href,
  });
}

/**
 * Lead confirmado (formulário enviado com sucesso ao webhook).
 * Use no GTM como acionador de conversão "Evento personalizado = generate_lead".
 * Só leva identificadores do formulário/botão — nunca dados pessoais.
 */
export function trackLead(data: {
  form_name: string;
  form_id?: string;
  button_id?: string;
  button_section?: string;
  product_id?: string;
}): void {
  if (typeof window === "undefined") return;
  pushDataLayer({
    event: "generate_lead",
    form_name: data.form_name,
    form_id: data.form_id ?? "",
    cta_id: data.button_id ?? "",
    cta_local: data.button_section ?? "",
    product_id: data.product_id ?? "",
    page_url: window.location.origin + window.location.pathname,
  });
}

/** Inscrição na newsletter — evento separado para não contar como lead comercial. */
export function trackNewsletterSignup(): void {
  if (typeof window === "undefined") return;
  pushDataLayer({
    event: "newsletter_signup",
    page_url: window.location.origin + window.location.pathname,
  });
}
