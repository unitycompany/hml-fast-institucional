/* Rastreamento do site → dataLayer (GTM). Todo evento passa por este arquivo.

   PADRÃO DE NOMES (vale para toda página nova)
   - Eventos: snake_case, nomes do GA4 quando existirem
       cta_click          clique em botão/link (menu, CTAs, cliques de saída)
       generate_lead      formulário enviado com sucesso (conversão)
       newsletter_signup  inscrição na newsletter (não é lead comercial)
       phone_click        clique em link de telefone (tel:)
   - cta_id:    em português, minúsculo, sem acento, só a-z 0-9 e "_": <área>_<elemento>[_<detalhe>]
                ex.: home_parcerias_contato, atacado_hero_site, produto_form_<id>
   - cta_local: seção onde o clique aconteceu, mesmo formato (ex.: header_menu, hero_atacado).
                Nunca a URL — a página já vai em page_url.
   - page_url:  sempre domínio + caminho, sem parâmetros (UTMs/gclid ficam fora).
   O formato de cta_id/cta_local é garantido aqui (slugRastreio): quem chama só escolhe o nome.

   Nada de dado pessoal (nome, e-mail, telefone digitado) entra no dataLayer.
   As UTMs não são tocadas aqui: o UtmPersist repassa a atribuição original. */

type DataLayerItem = Record<string, unknown>;

function pushDataLayer(item: DataLayerItem): void {
  try {
    const w = window as unknown as { dataLayer?: DataLayerItem[] };
    (w.dataLayer ??= []).push(item);
  } catch {
    // rastreamento nunca pode travar a navegação
  }
}

/** Formato único de identificador: "Hero Atacado-CTA" → "hero_atacado_cta". */
export function slugRastreio(valor: string): string {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

/** Seção do clique; URL ou vazio viram "conteudo" (a página já vai em page_url). */
function localRastreio(local: string): string {
  if (!local || local.startsWith("/") || /^https?:/i.test(local)) return "conteudo";
  return slugRastreio(local) || "conteudo";
}

function paginaAtual(): string {
  return window.location.origin + window.location.pathname;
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
    cta_id: slugRastreio(id) || "cta_sem_id",
    cta_url: url,
    cta_local: localRastreio(local),
    cta_label: label,
    cta_externo: externo,
    page_url: paginaAtual(),
  });
}

/**
 * Lead confirmado (formulário enviado com sucesso).
 * Use no GTM como acionador de conversão "Evento personalizado = generate_lead".
 * Só leva identificadores do formulário/botão — nunca dados pessoais.
 * `extra`: campos próprios de um formulário (ex.: franquia), sempre além dos padrão.
 */
export function trackLead(data: {
  form_name: string;
  form_id?: string;
  button_id?: string;
  button_section?: string;
  product_id?: string;
  extra?: Record<string, string | undefined>;
}): void {
  if (typeof window === "undefined") return;
  pushDataLayer({
    ...(data.extra ?? {}),
    event: "generate_lead",
    form_name: data.form_name,
    form_id: data.form_id ?? "",
    cta_id: data.button_id ? slugRastreio(data.button_id) : "",
    cta_local: data.button_section ? localRastreio(data.button_section) : "",
    product_id: data.product_id ?? "",
    page_url: paginaAtual(),
  });
}

/** Inscrição na newsletter — evento separado para não contar como lead comercial. */
export function trackNewsletterSignup(): void {
  if (typeof window === "undefined") return;
  pushDataLayer({
    event: "newsletter_signup",
    page_url: paginaAtual(),
  });
}

/** Clique em telefone (tel:). No GTM: "Evento personalizado = phone_click". */
export function trackPhoneClick(url: string, label = ""): void {
  if (typeof window === "undefined") return;
  pushDataLayer({
    event: "phone_click",
    click_url: url,
    click_label: label,
    click_type: "phone",
    page_url: paginaAtual(),
  });
}
