"use client";

/* Formulário de franquia — envia para o MESMO webhook e no MESMO formato da LP oficial
   (franquias.fastsistemasconstrutivos.com.br/empresario), para o lead chegar igual no CRM.
   Webhook e campos copiados do script FormularioLead da LP. Não alterar sem alinhar com
   quem mantém o fluxo do n8n. */

import { useState, type FormEvent } from "react";
import { getAttribution, getAttributionContext } from "@/utils/attribution";
import { useIdioma } from "@/i18n/useIdioma";
import { trackLead } from "@/utils/cta";
import { dadosDoNavegador, deviceInfo } from "@/utils/webhook";
import { FRANQUIA_ES } from "../es";

const WEBHOOK_FRANQUIA = "https://n8n.unitycompany.com.br/webhook/formularios-franquia";
const TIMEOUT_MS = 12_000;

const DDDS = new Set([11,12,13,14,15,16,17,18,19,21,22,24,27,28,31,32,33,34,35,37,38,41,42,43,44,45,46,47,48,49,51,53,54,55,61,62,63,64,65,66,67,68,69,71,73,74,75,77,79,81,82,83,84,85,86,87,88,89,91,92,93,94,95,96,97,98,99]);
const ESTADOS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];
const CAPITAIS = ["A partir de R$ 300 mil", "De R$ 300 mil a R$ 500 mil", "Acima de R$ 500 mil"];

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
  telefoneInternacional: "Digite o telefone com código do país e de área.",
};

type Campos = { nome: string; tel: string; email: string; capital: string; cidade: string; estado: string; consentimento: boolean };
type Erros = Partial<Record<keyof Campos, string>>;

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
  const [campos, setCampos] = useState<Campos>({ nome: "", tel: "", email: "", capital: "", cidade: "", estado: "", consentimento: false });
  const [erros, setErros] = useState<Erros>({});
  const [estado, setEstado] = useState<"form" | "enviando" | "erro">("form");

  const set = <K extends keyof Campos>(k: K, v: Campos[K]) => {
    setCampos((c) => ({ ...c, [k]: v }));
    setErros((e) => ({ ...e, [k]: undefined }));
  };

  const validar = (): Erros => {
    const e: Erros = {};
    if (campos.nome.trim().split(/\s+/).filter((p) => p.length >= 2).length < 2) e.nome = ERROS.nome;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(campos.email.trim())) e.email = ERROS.email;
    if (internacional) {
      const d = campos.tel.replace(/\D+/g, "");
      if (d.length < 10 || d.length > 15) e.tel = ERROS.telefoneInternacional;
    } else {
      const tel = validarTelefone(campos.tel);
      if (tel) e.tel = ERROS[tel];
    }
    if (!campos.capital) e.capital = ERROS.capital;
    if (campos.cidade.trim().length < 2) e.cidade = ERROS.cidade;
    if (!campos.estado) e.estado = ERROS.estado;
    if (!campos.consentimento) e.consentimento = ERROS.consentimento;
    return e;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (estado === "enviando") return;
    const e = validar();
    setErros(e);
    const primeiro = Object.keys(e)[0];
    if (primeiro) {
      document.getElementById(`franquia-${primeiro}`)?.focus();
      return;
    }

    setEstado("enviando");
    const attr = getAttribution();
    const ctx = getAttributionContext();
    const nome = campos.nome.trim();
    const d = internacional ? campos.tel.replace(/\D+/g, "") : digitos(campos.tel);
    const pagina = window.location.href;

    // Mesmo formato da LP oficial (FormularioLead). Campos extras do institucional vêm no fim.
    const payload: Record<string, unknown> = {
      id: `FORMULARIO - LP - FRANQUIAS - ${nome}`,
      form_name: "Franquia",
      site: window.location.hostname,
      name: nome,
      email: campos.email.trim(),
      phone_raw: campos.tel.trim(),
      phone_e164: internacional ? `+${d}` : d.length === 10 || d.length === 11 ? `+55${d}` : "",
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
      capital: campos.capital,
      capital_investimento: campos.capital,
      cidade: campos.cidade.trim(),
      estado: campos.estado,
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
    };

    try {
      await enviar(payload);
      // generate_lead no formato padrão do site (cta.ts) + os campos da LP de franquias,
      // que o GTM já usa (sem dados pessoais).
      trackLead({
        form_name: "Franquia",
        form_id: "franquia",
        button_section: "formulario_franquia",
        extra: {
          variante,
          publico,
          capital_investimento: campos.capital,
          estado: campos.estado,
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

  const campo = (id: keyof Campos) => ({
    id: `franquia-${id}`,
    "aria-invalid": erros[id] ? true : undefined,
    "aria-describedby": erros[id] ? `franquia-${id}-erro` : undefined,
  });
  const erro = (id: keyof Campos) =>
    erros[id] ? <span className="form__erro" id={`franquia-${id}-erro`}>{t(erros[id]!)}</span> : null;

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label className="form__campo form__campo--largo">
        <span>{t("Nome completo")}</span>
        <input {...campo("nome")} type="text" autoComplete="name" value={campos.nome} onChange={(e) => set("nome", e.target.value)} />
        {erro("nome")}
      </label>
      <label className="form__campo">
        <span>{t("WhatsApp com DDD")}</span>
        <input
          {...campo("tel")}
          type="tel"
          autoComplete={internacional ? "tel" : "tel-national"}
          inputMode="tel"
          placeholder={internacional ? "+595 21 000 000" : "(11) 99999-9999"}
          value={campos.tel}
          onChange={(e) => set("tel", internacional ? e.target.value : mascararTelefone(e.target.value))}
        />
        {erro("tel")}
      </label>
      <label className="form__campo">
        <span>{t("E-mail")}</span>
        <input {...campo("email")} type="email" autoComplete="email" value={campos.email} onChange={(e) => set("email", e.target.value)} />
        {erro("email")}
      </label>
      <label className="form__campo form__campo--largo">
        <span>{t("Capital disponível para investir")}</span>
        <select {...campo("capital")} value={campos.capital} onChange={(e) => set("capital", e.target.value)}>
          <option value="">{t("Selecione uma faixa")}</option>
          {/* o valor enviado ao CRM continua em português, igual ao da LP */}
          {CAPITAIS.map((c) => <option key={c} value={c}>{t(c)}</option>)}
        </select>
        {erro("capital")}
      </label>
      <label className="form__campo">
        <span>{t("Cidade de interesse")}</span>
        <input {...campo("cidade")} type="text" autoComplete="address-level2" value={campos.cidade} onChange={(e) => set("cidade", e.target.value)} />
        {erro("cidade")}
      </label>
      <label className="form__campo">
        <span>{t("Estado")}</span>
        <select {...campo("estado")} value={campos.estado} onChange={(e) => set("estado", e.target.value)}>
          <option value="">{t("Selecione o estado")}</option>
          {ESTADOS.map((uf) => <option key={uf} value={uf}>{uf}</option>)}
          {internacional ? <option value="Outro país">{t("Outro país")}</option> : null}
        </select>
        {erro("estado")}
      </label>
      <label className="form__consentimento form__campo--largo">
        <input {...campo("consentimento")} type="checkbox" checked={campos.consentimento} onChange={(e) => set("consentimento", e.target.checked)} />
        <span>{t("Autorizo a Fast Sistemas Construtivos a entrar em contato por e-mail, telefone e WhatsApp sobre a oportunidade de franquia.")}</span>
      </label>
      {erro("consentimento")}

      <button type="submit" className="form__enviar form__campo--largo" disabled={estado === "enviando"}>
        {estado === "enviando" ? t("Enviando…") : t("Quero receber a apresentação")}
      </button>
      <p className="form__nota form__campo--largo" role="status">
        {estado === "erro" ? <span className="form__erro">{t(ERROS.envio)}</span> : null}
        {t("Seus dados são usados apenas para este contato. Consulte a")}{" "}
        <a href={rota("/politicas/privacidade/")}>{t("Política de Privacidade")}</a>.
      </p>
    </form>
  );
}
