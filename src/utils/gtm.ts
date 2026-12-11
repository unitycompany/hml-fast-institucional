/* Google Tag Manager — ponto ÚNICO de instalação do site.

   Como funciona
   - O layout raiz (src/app/layout.tsx) põe `GTM_HEAD_SCRIPT` no <head> de TODAS as páginas
     geradas (pt, /es, /obrigado, /es/gracias, 404...). Página nova já nasce com o GTM:
     não instale o container em página nenhuma, nem crie outro <script> do Google.
   - /admin fica de fora (painel interno, não entra nas métricas).
   - LGPD: o consentimento padrão é "denied" (Consent Mode v2). O gtm.js só é baixado depois
     que o visitante aceita os cookies — na hora, pelo popup, ou nas visitas seguintes, já no
     <head>, antes de a página montar.
   - Eventos do site (cta_click, generate_lead, newsletter_signup) vão para o dataLayer
     por src/utils/cta.ts; ficam na fila e são lidos quando o GTM carregar. */

export const GTM_ID = "GTM-M2BPC3G";
export const CONSENT_STORAGE_KEY = "cookie_consent_choice";

type ConsentState = "granted" | "denied";
type DataLayerItem = Record<string, unknown> | IArguments;
type GtmWindow = Window & {
  dataLayer?: DataLayerItem[];
  gtag?: (...args: unknown[]) => void;
  __gtm_loaded?: boolean;
  __gtm_id?: string;
};

function consentObject(state: ConsentState) {
  return {
    ad_storage: state,
    analytics_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  };
}

/** Script inline do <head>. Sem dependências: roda antes do React.
    O ID pode vir do CMS FAST (Integrações → Google Tag); sem ele, vale GTM_ID. */
export const gtmHeadScript = (id: string = GTM_ID) => `(function(w,d){
w.__gtm_id=${JSON.stringify(id)};
w.dataLayer=w.dataLayer||[];
w.gtag=w.gtag||function(){w.dataLayer.push(arguments);};
if(/(^|\\/)admin(\\/|$)/.test(w.location.pathname))return;
var denied=${JSON.stringify(consentObject("denied"))};
w.gtag('consent','default',Object.assign({wait_for_update:500},denied));
w.dataLayer.push({event:'consent_default',consent:Object.assign({wait_for_update:500},denied)});
var aceito=false;try{aceito=w.localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)})==='accepted';}catch(e){}
if(!aceito)return;
var granted=${JSON.stringify(consentObject("granted"))};
w.gtag('consent','update',granted);
w.dataLayer.push({event:'consent_update',consent:granted});
w.__gtm_loaded=true;
w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(w.__gtm_id);
d.head.appendChild(s);
})(window,document);`;
export const GTM_HEAD_SCRIPT = gtmHeadScript();

function gtmWindow(): GtmWindow | null {
  if (typeof window === "undefined") return null;
  const w = window as GtmWindow;
  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  }
  return w;
}

/** Atualiza o Consent Mode. Também empurra o evento `consent_update` (mesmo formato de antes),
    para não quebrar acionadores do container que já dependem dele. */
export function updateConsent(state: ConsentState): void {
  const w = gtmWindow();
  if (!w) return;
  const consent = consentObject(state);
  w.gtag!("consent", "update", consent);
  w.dataLayer!.push({ event: "consent_update", consent });
}

/** Baixa o gtm.js uma única vez por carregamento de página. */
export function loadGTM(): void {
  const w = gtmWindow();
  if (!w || w.__gtm_loaded) return;
  w.__gtm_loaded = true;
  w.dataLayer!.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(w.__gtm_id || GTM_ID)}`;
  document.head.appendChild(script);
}
