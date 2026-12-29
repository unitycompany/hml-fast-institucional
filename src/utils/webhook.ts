/**
 * Utilitário centralizado para envio de formulários ao webhook do n8n.
 *
 * Webhook: https://n8n.unitycompany.com.br/webhook/fastsistemas/formularios-dos-sites
 *
 * Todos os formulários do site passam por aqui para garantir
 * padronização do payload, inclusão automática de UTMs e timestamps.
 */

import { getAttribution, getAttributionContext } from "./attribution";
import { trackLead, trackPhoneClick } from "./cta";

/** Destino do código. NEXT_PUBLIC_FORM_WEBHOOK (só em teste local) desvia todos os formulários do site. */
export const destinoDoCodigo = (url: string) => process.env.NEXT_PUBLIC_FORM_WEBHOOK || url;

const WEBHOOK_URL = destinoDoCodigo("https://n8n.unitycompany.com.br/webhook/fastsistemas/formularios-dos-sites");

const SITE_DOMAIN = "fastsistemasconstrutivos.com.br";

// ────────────────────────────────────────────────────────
// Tipos
// ────────────────────────────────────────────────────────

export interface WebhookFormPayload {
  /** Identificador único do envio (ex: "FORMULARIO - SITE - CONTATO - João") */
  id: string;
  /** Nome do formulário (ex: "Contato", "Produto", "Newsletter") */
  form_name: string;
  /** Domínio de origem */
  site: string;
  /** Nome do lead */
  name: string;
  /** E-mail do lead */
  email: string;
  /** Telefone somente dígitos (ex: "21987654321") */
  phone_raw: string;
  /** Telefone em formato E.164 (ex: "+5521987654321") */
  phone_e164: string;
  /** URL completa da página no momento do envio */
  page_url: string;
  /** Timestamp ISO 8601 */
  submitted_at_iso: string;
  /** Timestamp formatado pt-BR (dd/mm/yyyy - hh:mm:ss) */
  submitted_at_br: string;
  /** UTMs e click IDs */
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  utm_id: string;
  gclid: string;
  gbraid: string;
  wbraid: string;
  fbclid: string;
  msclkid: string;
  ttclid: string;
  igshid: string;
  /** URL da página no momento do envio (duplicado para compatibilidade) */
  currentPageUrl: string;
  /** Campos extras específicos de cada formulário */
  [key: string]: unknown;
}

// ────────────────────────────────────────────────────────
// Helpers internos
// ────────────────────────────────────────────────────────

function readUtmFromSession(): Record<string, string> {
  if (typeof window === "undefined") return {};
  // Fonte única: localStorage (com consentimento) ou sessionStorage, com TTL + last-paid-click.
  return getAttribution();
}

function nowBrazil(): { iso: string; br: string } {
  const now = new Date();
  const iso = now.toISOString();

  // Formato brasileiro: dd/mm/yyyy - hh:mm:ss  (fuso America/Sao_Paulo)
  const options: Intl.DateTimeFormatOptions = {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  };
  const parts = new Intl.DateTimeFormat("pt-BR", options).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const br = `${get("day")}/${get("month")}/${get("year")} - ${get("hour")}:${get("minute")}:${get("second")}`;

  return { iso, br };
}

function phoneRaw(digits: string): string {
  // o 55 só é o código do país quando sobra um telefone inteiro depois dele (existe o DDD 55, no RS)
  const d = digits.replace(/\D/g, "");
  return d.length > 11 ? d.replace(/^55/, "") : d;
}

function phoneE164(digits: string): string {
  const raw = phoneRaw(digits);
  return raw ? `+55${raw}` : "";
}

function currentPageUrl(): string {
  if (typeof window === "undefined") return "";
  return window.location.href;
}

// Informações técnicas mínimas do dispositivo (categoria, navegador e sistema).
// Não envia o user agent completo — minimização de dados (LGPD).
export function deviceInfo(): { device_category: string; browser: string; os: string } {
  if (typeof navigator === "undefined") return { device_category: "", browser: "", os: "" };
  const ua = navigator.userAgent;

  let device_category = "desktop";
  if (/iPad|Tablet|PlayBook/i.test(ua) || (ua.includes("Android") && !ua.includes("Mobile"))) device_category = "tablet";
  else if (/iPhone|iPod|Android.*Mobile|webOS|BlackBerry|Opera Mini|IEMobile/i.test(ua)) device_category = "mobile";

  let browser = "Outro";
  if (ua.includes("Edg/")) browser = "Edge";
  else if (ua.includes("OPR/") || ua.includes("Opera")) browser = "Opera";
  else if (ua.includes("SamsungBrowser/")) browser = "Samsung Internet";
  else if (ua.includes("Firefox/") || ua.includes("FxiOS/")) browser = "Firefox";
  else if (ua.includes("Chrome/") || ua.includes("CriOS/")) browser = "Chrome";
  else if (ua.includes("Safari/")) browser = "Safari";

  let os = "Outro";
  if (/iPhone|iPad|iPod/.test(ua)) os = "iOS";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("Windows")) os = "Windows";
  else if (ua.includes("Mac OS X")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";

  return { device_category, browser, os };
}

// Cookies das plataformas de anúncio + dados do navegador, para conversões offline
// (Google Ads) e API de Conversões (Meta). Os cookies só existem depois do aceite de
// cookies (o GTM só carrega com consentimento), então nada é lido sem consentimento.
function lerCookie(nome: string): string {
  try {
    const par = document.cookie.split("; ").find((c) => c.startsWith(`${nome}=`));
    return par ? decodeURIComponent(par.slice(nome.length + 1)) : "";
  } catch {
    return "";
  }
}

export function dadosDoNavegador(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const attr = getAttribution();

  // Meta: _fbc vem do cookie; sem ele, monta no formato oficial a partir do fbclid salvo
  let fbc = lerCookie("_fbc");
  if (!fbc && attr.fbclid) {
    const quando = Date.parse(getAttributionContext().attribution_captured_at || "") || Date.now();
    fbc = `fb.1.${quando}.${attr.fbclid}`;
  }

  // GA4: "GA1.1.123456789.1700000000" → client_id "123456789.1700000000"
  const ga = lerCookie("_ga");
  const gaClientId = ga ? ga.split(".").slice(-2).join(".") : "";

  let fuso = "";
  try { fuso = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { /* sem Intl */ }

  return {
    fbp: lerCookie("_fbp"),
    fbc,
    ga_client_id: gaClientId,
    gcl_aw: lerCookie("_gcl_aw"),
    gcl_au: lerCookie("_gcl_au"),
    user_agent: navigator.userAgent || "",
    browser_language: navigator.language || "",
    screen_resolution: window.screen ? `${window.screen.width}x${window.screen.height}` : "",
    viewport_size: `${window.innerWidth}x${window.innerHeight}`,
    timezone: fuso,
  };
}

// ────────────────────────────────────────────────────────
// Builder público
// ────────────────────────────────────────────────────────

export interface BuildPayloadOptions {
  /** Categoria que aparece no id (ex: "CONTATO", "PRODUTO", "NEWSLETTER") */
  formTag: string;
  /** Nome amigável do formulário (ex: "Contato", "Produto - Placa Drywall") */
  formName: string;
  /** Nome do lead */
  name: string;
  /** E-mail do lead */
  email: string;
  /** Dígitos do telefone (pode conter +55, parênteses, etc — será limpo) */
  phone: string;
  /** Campos extras a serem mesclados no payload */
  extra?: Record<string, unknown>;
}

export function buildFormPayload(opts: BuildPayloadOptions): WebhookFormPayload {
  const utms = readUtmFromSession();
  const { iso, br } = nowBrazil();
  const pageUrl = currentPageUrl();
  const raw = phoneRaw(opts.phone);

  return {
    id: `FORMULARIO - SITE - ${opts.formTag} - ${opts.name.trim()}`,
    form_name: opts.formName,
    site: SITE_DOMAIN,
    name: opts.name.trim(),
    email: opts.email.trim(),
    phone_raw: raw,
    phone_e164: phoneE164(opts.phone),
    page_url: pageUrl,
    submitted_at_iso: iso,
    submitted_at_br: br,
    utm_source: utms.utm_source ?? "",
    utm_medium: utms.utm_medium ?? "",
    utm_campaign: utms.utm_campaign ?? "",
    utm_content: utms.utm_content ?? "",
    utm_term: utms.utm_term ?? "",
    utm_id: utms.utm_id ?? "",
    gclid: utms.gclid ?? "",
    gbraid: utms.gbraid ?? "",
    wbraid: utms.wbraid ?? "",
    fbclid: utms.fbclid ?? "",
    msclkid: utms.msclkid ?? "",
    ttclid: utms.ttclid ?? "",
    igshid: utms.igshid ?? "",
    gad_source: utms.gad_source ?? "",
    gad_campaignid: utms.gad_campaignid ?? "",
    currentPageUrl: pageUrl,
    // Entrada da campanha / da sessão e referenciador externo (ver utils/attribution)
    ...(typeof window !== "undefined" ? getAttributionContext() : {}),
    ...deviceInfo(),
    ...dadosDoNavegador(),
    ...opts.extra,
  };
}

// ────────────────────────────────────────────────────────
// Envio ao webhook
// ────────────────────────────────────────────────────────

const CMS_TIMEOUT_MS = 12_000;

/**
 * Entrega um formulário: primeiro ao CMS, que repassa ao webhook cadastrado lá; sem webhook, com erro
 * ou sem resposta, ao destino do código. Só falha se os dois falharem.
 */
export async function entregar(urlCms: string, corpo: unknown, peloCodigo: () => Promise<void>): Promise<void> {
  if (urlCms) {
    const controle = new AbortController();
    const relogio = window.setTimeout(() => controle.abort(), CMS_TIMEOUT_MS);
    try {
      // sem Content-Type de JSON: o navegador manda direto, sem a consulta prévia de permissão
      const res = await fetch(urlCms, { method: "POST", body: JSON.stringify(corpo), signal: controle.signal });
      if (res.ok && (await res.json())?.ok === true) return;
    } catch {
      // CMS fora do ar ou lento: segue para o destino do código
    } finally {
      window.clearTimeout(relogio);
    }
  }
  await peloCodigo();
}

/** POST simples ao destino do código. */
export async function postarNoCodigo(url: string, corpo: unknown): Promise<void> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
  if (!res.ok) throw new Error(`Webhook respondeu com status ${res.status}`);
}

export async function submitToWebhook(payload: WebhookFormPayload, urlCms = ""): Promise<void> {
  await entregar(urlCms, [payload], () => postarNoCodigo(WEBHOOK_URL, [payload]));

  // Lead confirmado → dataLayer (GTM/GA4/Google Ads). Disparado aqui, num ponto só,
  // para cobrir todos os formulários — inclusive os que não redirecionam para /obrigado
  // (formulário antes do WhatsApp e página de Contato em português).
  trackLead({
    form_name: payload.form_name,
    form_id: String(payload.id ?? "").split(" - ").slice(0, 3).join(" - "),
    button_id: typeof payload.button_id === "string" ? payload.button_id : "",
    button_section: typeof payload.button_section === "string" ? payload.button_section : "",
    product_id: typeof payload.product_id === "string" ? payload.product_id : "",
  });
}

// ────────────────────────────────────────────────────────
// Tracking de cliques em links externos (WhatsApp, tel, etc.)
// ────────────────────────────────────────────────────────

export interface ClickLinkPayload {
  id: string;
  form_name: string;
  site: string;
  name: string;
  email: string;
  phone_raw: string;
  phone_e164: string;
  page_url: string;
  submitted_at_iso: string;
  submitted_at_br: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  gclid: string;
  fbclid: string;
  currentPageUrl: string;
  click_url: string;
  click_label: string;
  click_type: string;
  [key: string]: unknown;
}

/**
 * Clique em link de telefone (tel:) → evento `phone_click` no dataLayer.
 * Antes era enviado como um `gtm.click` "fabricado" — nome reservado do GTM, que
 * disparava acionadores de clique com dados inventados. Agora é um evento próprio.
 *
 * @param url    URL clicada (ex: "tel:+552199288228")
 * @param label  Rótulo do link (ex: "Telefone")
 */
export function trackClickLink(url: string, label: string = ""): void {
  trackPhoneClick(url, label);
}
