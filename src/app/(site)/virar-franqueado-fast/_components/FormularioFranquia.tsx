"use client";

/* Formulário de franquia — envia para o MESMO webhook e no MESMO formato da LP oficial
   (franquias.fastsistemasconstrutivos.com.br/empresario), para o lead chegar igual no CRM.
   Webhook e campos copiados do script FormularioLead da LP. Não alterar sem alinhar com
   quem mantém o fluxo do n8n.
   Campos, textos e destino são editáveis no CMS FAST (content/formularios.ts): os campos criados lá vão
   em `campos_extras`, e os do código continuam com os nomes de sempre. */

import { useRef, useState, type FormEvent } from "react";
import { getAttribution, getAttributionContext } from "@/utils/attribution";
import { useIdioma } from "@/i18n/useIdioma";
import { trackLead } from "@/utils/cta";
import { dadosDoNavegador, destinoDoCodigo, deviceInfo, entregar } from "@/utils/webhook";
import { useFormulario } from "@/components/ConteudoCms";
import { novoEnvio, resposta, respostaDe, respostasExtras, type CampoForm } from "@/content/formularios";
import { FRANQUIA_ES } from "../es";

const WEBHOOK_FRANQUIA = destinoDoCodigo("https://n8n.unitycompany.com.br/webhook/formularios-franquia");
const TIMEOUT_MS = 12_000;

const DDDS = new Set([11,12,13,14,15,16,17,18,19,21,22,24,27,28,31,32,33,34,35,37,38,41,42,43,44,45,46,47,48,49,51,53,54,55,61,62,63,64,65,66,67,68,69,71,73,74,75,77,79,81,82,83,84,85,86,87,88,89,91,92,93,94,95,96,97,98,99]);

const ERROS = {
  nome: "Digite seu nome e sobrenome.",
  email: "Digite um e-mail válido.",
  telefoneFormato: "Digite um telefone com DDD: celular (11 dígitos) ou fixo (10 dígitos).",
  telefoneDdd: "DDD inválido. Confira o código da sua cidade.",
  telefoneRepetido: "Esse número não parece válido. Confira os dígitos.",
  capital: "Selecione a faixa de capital disponível.",
  cidade: "Informe a cidade de interesse.",
  estado: "Selecione o estado.",
  consentimento: "É necessário autorizar o contato para enviar.",
  envio: "Não conseguimos enviar agora. Verifique sua conexão e tente novamente em instantes.",
  vazio: "Preencha este campo.",
  telefoneInternacional: "Digite o telefone com código do país e de área.",
};

type Erros = Record<string, string | undefined>;

// id de sempre dos campos do código
const ID: Record<string, string> = { telefone: "tel" };
const AUTO: Record<string, string> = { nome: "name", email: "email", cidade: "address-level2" };

function digitos(v: string) {
  const d = v.replace(/\D+/g, "");
  return d.startsWith("55") && (d.length === 12 || d.length === 13) ? d.slice(2) : d;
}

function validarTelefone(v: string): keyof typeof ERROS | null {
  const d = digitos(v);
  if (d.length !== 10 && d.length !== 11) return "telefoneFormato";
  if (!DDDS.has(Number(d.slice(0, 2)))) return "telefoneDdd";
  const numero = d.slice(2);
  if (/^(\d)\1+$/.test(numero)) return "telefoneRepetido";
  if ((numero.length === 9 && !numero.startsWith("9")) || (numero.length === 8 && /^[01]/.test(numero))) return "telefoneFormato";
  return null;
}

function mascararTelefone(v: string) {
  const d = digitos(v).slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function agoraBr() {
  const n = new Date();
  const p = (x: number) => String(x).padStart(2, "0");
  return `${p(n.getDate())}/${p(n.getMonth() + 1)}/${n.getFullYear()} - ${p(n.getHours())}:${p(n.getMinutes())}:${p(n.getSeconds())}`;
}

async function enviar(payload: Record<string, unknown>) {
  // Mesma política da LP: até 3 tentativas, só repete em erro de rede ou 5xx.
  const esperas = [800, 2000];
  let ultimo: unknown;
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(WEBHOOK_FRANQUIA, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify([payload]),
        signal: ctrl.signal,
      });
      if (res.ok) return;
      ultimo = new Error(`Webhook respondeu ${res.status}`);
      if (res.status < 500) throw ultimo;
    } catch (e) {
      ultimo = e;
      if (e instanceof DOMException && e.name === "AbortError") throw e;
      if (e instanceof Error && e.message.startsWith("Webhook respondeu 4")) throw e;
    } finally {
      window.clearTimeout(timer);
    }
    const espera = esperas[tentativa - 1];
    if (espera !== undefined && tentativa < 3) await new Promise((r) => window.setTimeout(r, espera));
  }
  throw ultimo;
}

export default function FormularioFranquia({
  variante,
  publico,
}: {
  variante: string;
  publico: string;
}) {
  const { rota, t, idioma } = useIdioma(FRANQUIA_ES);
  // Em espanhol o visitante pode ser de fora do Brasil: telefone internacional e opção "Outro país".
  const internacional = idioma === "es";
  const form = useFormulario("franquia", t);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [consentimento, setConsentimento] = useState(false);
  const [erros, setErros] = useState<Erros>({});
  const [estado, setEstado] = useState<"form" | "enviando" | "erro">("form");
  const envio = useRef({ de: "", id: "" });

  const set = (chave: string, valor: string) => {
    setValores((v) => ({ ...v, [chave]: valor }));
    setErros((e) => ({ ...e, [chave]: undefined }));
  };

  const problema = (c: CampoForm): string | undefined => {
    const v = resposta(c, valores, idioma);
    if (!v && !c.obrigatorio) return undefined;
    if (c.tipo === "telefone") {
      if (internacional) {
        const d = v.replace(/\D+/g, "");
        return d.length < 10 || d.length > 15 ? ERROS.telefoneInternacional : undefined;
      }
      const tel = validarTelefone(v);
      return tel ? ERROS[tel] : undefined;
    }
    if (c.tipo === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? undefined : ERROS.email;
    if (!c.original) return v ? undefined : ERROS.vazio;
    if (c.chave === "nome") return v.split(/\s+/).filter((p) => p.length >= 2).length < 2 ? ERROS.nome : undefined;
    if (c.chave === "cidade") return v.length < 2 ? ERROS.cidade : undefined;
    return v ? undefined : ERROS[c.chave as "capital" | "estado"] ?? ERROS.vazio;
  };

  const validar = (): Erros => {
    const e: Erros = {};
    for (const c of form.campos) {
      const p = problema(c);
      if (p) e[c.chave] = p;
    }
    if (!consentimento) e.consentimento = ERROS.consentimento;
    return e;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (estado === "enviando") return;
    const e = validar();
    setErros(e);
    const primeiro = Object.keys(e)[0];
    if (primeiro) {
      document.getElementById(idDo(primeiro))?.focus();
      return;
    }

    setEstado("enviando");
    const attr = getAttribution();
    const ctx = getAttributionContext();
    const de = (chave: string) => respostaDe(chave, form.campos, valores, idioma);
    const nome = de("nome");
    const tel = de("telefone");
    const capital = de("capital");
    const d = internacional ? tel.replace(/\D+/g, "") : digitos(tel);
    envio.current = novoEnvio(envio.current, valores);
    const pagina = window.location.href;

    // Mesmo formato da LP oficial (FormularioLead). Campos extras do institucional vêm no fim.
    const payload: Record<string, unknown> = {
      id: `FORMULARIO - LP - FRANQUIAS - ${nome}`,
      form_name: "Franquia",
      site: window.location.hostname,
      name: nome,
      email: de("email"),
      phone_raw: tel,
      phone_e164: internacional ? d && `+${d}` : d.length === 10 || d.length === 11 ? `+55${d}` : "",
      page_url: ctx.attribution_landing_url ?? pagina,
      submitted_at_iso: new Date().toISOString(),
      submitted_at_br: agoraBr(),
      utm_source: attr.utm_source ?? "orgânico",
      utm_medium: attr.utm_medium ?? "",
      utm_campaign: attr.utm_campaign ?? "",
      utm_content: attr.utm_content ?? "",
      utm_term: attr.utm_term ?? "",
      gclid: attr.gclid ?? "",
      gbraid: attr.gbraid ?? "",
      wbraid: attr.wbraid ?? "",
      fbclid: attr.fbclid ?? "",
      gad_source: attr.gad_source ?? "",
      gad_campaignid: attr.gad_campaignid ?? "",
      msclkid: attr.msclkid ?? "",
      capital,
      capital_investimento: capital,
      cidade: de("cidade"),
      estado: de("estado"),
      currentPageUrl: pagina,
      variante,
      publico,
      origem_site: "institucional",
      // mesmos dados extras dos outros formulários: cookies de anúncio, aparelho e navegador
      utm_id: attr.utm_id ?? "",
      ttclid: attr.ttclid ?? "",
      igshid: attr.igshid ?? "",
      ...deviceInfo(),
      ...dadosDoNavegador(),
      submission_id: envio.current.id,
      campos_extras: respostasExtras(form.campos, valores, idioma),
    };

    try {
      await entregar(form.urlCms, [payload], () => enviar(payload));
      // generate_lead no formato padrão do site (cta.ts) + os campos da LP de franquias,
      // que o GTM já usa (sem dados pessoais).
      trackLead({
        form_name: "Franquia",
        form_id: "franquia",
        button_section: "formulario_franquia",
        extra: {
          variante,
          publico,
          capital_investimento: capital,
          estado: de("estado"),
          utm_source: typeof payload.utm_source === "string" ? payload.utm_source : "",
        },
      });
      const destino = new URL(rota("/obrigado/"), window.location.origin);
      for (const [k, v] of Object.entries(attr)) if (v) destino.searchParams.set(k, v);
      window.location.assign(destino.toString());
    } catch (err) {
      console.error("[form-franquia] falha ao enviar", err);
      setEstado("erro");
    }
  };

  const idDo = (chave: string) => `franquia-${ID[chave] ?? chave}`;
  const campo = (chave: string) => ({
    id: idDo(chave),
    "aria-invalid": erros[chave] ? true : undefined,
    "aria-describedby": erros[chave] ? `${idDo(chave)}-erro` : undefined,
  });
  const erro = (chave: string) =>
    erros[chave] ? <span className="form__erro" id={`${idDo(chave)}-erro`}>{t(erros[chave]!)}</span> : null;

  const desenha = (c: CampoForm) => {
    const valor = valores[c.chave] ?? "";
    const rotulo = `${c.rotulo}${c.obrigatorio ? "" : ` (${t("opcional")})`}`;
    const largo = ["texto_longo", "caixa"].includes(c.tipo) || (c.original && ["nome", "capital"].includes(c.chave));
    if (c.tipo === "caixa") {
      return (
        <div key={c.chave} className="form__campo--largo">
          <label className="form__consentimento">
            <input {...campo(c.chave)} type="checkbox" checked={valor === "Sim"} onChange={(e) => set(c.chave, e.target.checked ? "Sim" : "")} />
            <span>{rotulo}</span>
          </label>
          {erro(c.chave)}
        </div>
      );
    }
    const escrita = { ...campo(c.chave), value: valor, placeholder: c.exemplo || undefined, autoComplete: c.original ? AUTO[c.chave] : undefined };
    return (
      <label key={c.chave} className={`form__campo${largo ? " form__campo--largo" : ""}`}>
        <span>{rotulo}</span>
        {c.tipo === "escolha" ? (
          <select {...campo(c.chave)} value={valor} onChange={(e) => set(c.chave, e.target.value)}>
            <option value="">{c.exemplo || "—"}</option>
            {/* o valor enviado ao CRM continua em português, igual ao da LP */}
            {c.opcoes.map((o) => <option key={o.valor} value={o.valor}>{o.label}</option>)}
          </select>
        ) : c.tipo === "texto_longo" ? (
          <textarea {...escrita} rows={3} onChange={(e) => set(c.chave, e.target.value)} />
        ) : c.tipo === "telefone" ? (
          <input {...escrita} type="tel" inputMode="tel" autoComplete={internacional ? "tel" : "tel-national"}
            onChange={(e) => set(c.chave, internacional ? e.target.value : mascararTelefone(e.target.value))} />
        ) : c.tipo === "numero" ? (
          <input {...escrita} type="number" step="any" onChange={(e) => set(c.chave, e.target.value)} />
        ) : (
          <input {...escrita} type={c.tipo === "email" ? "email" : "text"} onChange={(e) => set(c.chave, e.target.value)} />
        )}
        {erro(c.chave)}
      </label>
    );
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {form.campos.map(desenha)}
      <label className="form__consentimento form__campo--largo">
        <input {...campo("consentimento")} type="checkbox" checked={consentimento} onChange={(e) => { setConsentimento(e.target.checked); setErros((x) => ({ ...x, consentimento: undefined })); }} />
        <span>{t("Autorizo a Fast Sistemas Construtivos a entrar em contato por e-mail, telefone e WhatsApp sobre a oportunidade de franquia.")}</span>
      </label>
      {erro("consentimento")}

      <button type="submit" className="form__enviar form__campo--largo" disabled={estado === "enviando"}>
        {estado === "enviando" ? t("Enviando…") : form.textos.botao}
      </button>
      <p className="form__nota form__campo--largo" role="status">
        {estado === "erro" ? <span className="form__erro">{t(ERROS.envio)}</span> : null}
        {t("Seus dados são usados apenas para este contato. Consulte a")}{" "}
        <a href={rota("/politicas/privacidade/")}>{t("Política de Privacidade")}</a>.
      </p>
    </form>
  );
}
