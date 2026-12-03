// Fonte única de atribuição de origem (last-paid-click + TTL), com consentimento.
// Capta utm + click IDs da URL, persiste e mantém o último clique PAGO dentro da janela.
// Visita orgânica/direta não derruba uma origem paga já salva.
//
// Privacidade (opção B): só persiste em localStorage COM consentimento de cookie.
// Sem consentimento, usa sessionStorage (efêmero, como antes). Ao aceitar, o que estava
// na sessão é promovido pra localStorage (ver promoteAttributionToLocal, chamado no popup).
//
// Modelo portado da LP de Franquias (src/scripts/attribution.js), adaptado pra Next/TS,
// com a camada de consentimento e os click IDs completos.

const STORAGE_KEY = "fast:attr:v1";
const CONSENT_KEY = "cookie_consent_choice"; // mesma chave do CookieConsentPopup
const TTL_DAYS = 90; // janela de atribuição (padrão Google Ads). Muda aqui se precisar.
const DAY_MS = 24 * 60 * 60 * 1000;

export const PARAM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
  "ttclid",
  "igshid",
  "gad_source",
  "gad_campaignid",
] as const;

// Pago = tem click ID (a prova mais forte) OU utm_medium pago.
const CLICK_IDS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "ttclid", "gad_campaignid", "gad_source"];
const PAID_MEDIUMS = ["cpc", "ppc", "paid", "paidsearch", "paid_search", "paid_social", "paidsocial", "display", "cpm"];

type Attribution = Record<string, string>;
type StoredAttribution = Attribution & { expires_at?: string };

function consentGranted(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

function isPaid(attr: Attribution | null): boolean {
  if (!attr) return false;
  if (CLICK_IDS.some((k) => attr[k])) return true;
  return PAID_MEDIUMS.includes(String(attr.utm_medium || "").toLowerCase());
}

function hasOriginData(attr: Attribution | null): boolean {
  return !!attr && PARAM_KEYS.some((k) => attr[k]);
}

function readFromUrl(): Attribution {
  const out: Attribution = {};
  try {
    const params = new URLSearchParams(window.location.search);
    PARAM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) out[k] = v;
    });
    out.page_url = window.location.href;
    out.captured_at = new Date().toISOString();
    const ref = externalReferrer();
    if (ref) out.referrer = ref;
  } catch {
    // ambiente sem URL (SSR) — devolve o que tiver
  }
  return out;
}

function parseValid(raw: string | null): StoredAttribution | null {
  if (!raw) return null;
  try {
    const obj = JSON.parse(raw) as StoredAttribution;
    if (obj.expires_at && new Date(obj.expires_at) < new Date()) return null; // expirado
    return obj;
  } catch {
    return null;
  }
}

// Lê localStorage (prioritário) e cai pra sessionStorage. Remove o que expirou.
function readStored(): StoredAttribution | null {
  try {
    const local = parseValid(window.localStorage.getItem(STORAGE_KEY));
    if (local) return local;
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* localStorage indisponível */
  }
  try {
    const sess = parseValid(window.sessionStorage.getItem(STORAGE_KEY));
    if (sess) return sess;
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* sessionStorage indisponível */
  }
  return null;
}

// Grava no storage permitido pelo consentimento: localStorage com consent, senão sessionStorage.
function writeStored(attr: Attribution): void {
  const copy: StoredAttribution = { ...attr };
  copy.expires_at = new Date(Date.now() + TTL_DAYS * DAY_MS).toISOString();
  const raw = JSON.stringify(copy);
  try {
    if (consentGranted()) {
      window.localStorage.setItem(STORAGE_KEY, raw);
      window.sessionStorage.removeItem(STORAGE_KEY); // evita cópia duplicada/divergente
    } else {
      window.sessionStorage.setItem(STORAGE_KEY, raw);
      window.localStorage.removeItem(STORAGE_KEY); // sem consent: não deixa cópia persistente órfã
    }
  } catch {
    // storage indisponível (modo privado, bloqueado) — segue sem persistir
  }
}

// Aplica last-paid-click e persiste. Roda no boot e em cada mudança de rota (UtmPersist).
export function captureAttribution(): StoredAttribution | null {
  const current = readFromUrl();
  const stored = readStored();
  let next: Attribution | null;

  if (!hasOriginData(current)) {
    next = stored; // entrou direto / sem params: mantém o que tinha
  } else if (isPaid(current)) {
    next = current; // clique pago novo sempre vence
  } else if (stored && isPaid(stored)) {
    next = stored; // orgânico não derruba pago dentro da janela
  } else {
    next = current; // orgânico novo substitui orgânico/direto antigo
  }

  if (hasOriginData(next)) writeStored(next as Attribution);
  return (next as StoredAttribution) || null;
}

// Lida no submit do form e na propagação de links. Retorna só os params de origem.
export function getAttribution(): Attribution {
  const attr = readStored() || captureAttribution() || readFromUrl();
  const out: Attribution = {};
  if (attr) PARAM_KEYS.forEach((k) => { if (attr[k]) out[k] = attr[k]; });
  return out;
}

// true se a URL/link já carrega qualquer parâmetro de origem (UTM ou click ID).
// Usado para a regra "tudo ou nada": nunca misturar UTMs de uma campanha com o gclid de outra.
export function hasAnyOriginParam(params: URLSearchParams): boolean {
  return PARAM_KEYS.some((k) => !!params.get(k));
}

// Referenciador só quando vem de outro domínio (busca, rede social...). Navegação interna não conta.
function externalReferrer(): string {
  try {
    const ref = document.referrer;
    if (!ref) return "";
    const u = new URL(ref);
    if (u.host === window.location.host) return "";
    return u.origin + u.pathname; // sem query string: evita levar dados de terceiros
  } catch {
    return "";
  }
}

// ── Página de entrada da sessão (vale também para visita direta, sem campanha) ──
const LANDING_KEY = "fast:landing:v1";

export function captureLanding(): void {
  try {
    if (window.sessionStorage.getItem(LANDING_KEY)) return;
    window.sessionStorage.setItem(
      LANDING_KEY,
      JSON.stringify({
        landing_page: window.location.origin + window.location.pathname,
        landing_at: new Date().toISOString(),
        referrer: externalReferrer(),
      }),
    );
  } catch {
    /* sessionStorage indisponível */
  }
}

// Contexto extra para o webhook: entrada da campanha e entrada da sessão.
// Nunca vai para URLs nem para o dataLayer.
export function getAttributionContext(): Record<string, string> {
  const out: Record<string, string> = {};
  const stored = readStored();
  if (stored) {
    if (stored.page_url) out.attribution_landing_url = stored.page_url;
    if (stored.captured_at) out.attribution_captured_at = stored.captured_at;
    if (stored.referrer) out.attribution_referrer = stored.referrer;
  }
  try {
    const landing = JSON.parse(window.sessionStorage.getItem(LANDING_KEY) || "null") as Record<string, string> | null;
    if (landing) {
      if (landing.landing_page) out.session_landing_page = landing.landing_page;
      if (landing.landing_at) out.session_started_at = landing.landing_at;
      if (landing.referrer) out.session_referrer = landing.referrer;
    }
  } catch {
    /* sem dados de sessão */
  }
  return out;
}

// Chamado quando o usuário ACEITA cookies: migra a atribuição efêmera (sessionStorage)
// pra localStorage, pra valer cross-sessão a partir dali.
export function promoteAttributionToLocal(): void {
  try {
    const sess = parseValid(window.sessionStorage.getItem(STORAGE_KEY));
    if (sess) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sess));
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* storage indisponível */
  }
}
