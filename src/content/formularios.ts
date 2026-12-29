/**
 * Formulários editáveis pelo CMS FAST: os seis do site, com campos, textos e destino.
 *
 * `SECOES_FORMULARIOS` entra na lista de campos do CMS (content/editavel.ts) e `montarFormulario` junta o
 * que foi salvo lá com o código: o que ninguém alterou continua como aqui. O webhook cadastrado no CMS vale
 * sobre o do código (utils/webhook.ts → entregar).
 *
 * Tudo aqui está em português; em /es vale, nesta ordem: o texto em espanhol do CMS e o dicionário do site (t).
 * Os aceites de privacidade são fixos em cada formulário.
 */
import type { Idioma } from "@/i18n/idioma";
import { ESTADOS_BR, MOTIVOS_CONTATO } from "@/components/forms/motivosContato";

const TIPOS = [
  { value: "texto", label: "Texto curto" },
  { value: "texto_longo", label: "Texto longo" },
  { value: "email", label: "E-mail" },
  { value: "telefone", label: "Telefone" },
  { value: "numero", label: "Número" },
  { value: "escolha", label: "Escolha (lista de opções)" },
  { value: "caixa", label: "Caixa de marcar" },
];
export type TipoCampo = "texto" | "texto_longo" | "email" | "telefone" | "numero" | "escolha" | "caixa";
export type ChaveFormulario = "contato" | "popup_contato" | "popup_produto" | "newsletter" | "franquia" | "lgpd";

export type CampoForm = {
  chave: string;
  /** campo do código: chega no CRM com o nome de sempre; o resto vai em `campos_extras` */
  original: boolean;
  /** o nome do campo é diferente do que está no código */
  renomeado: boolean;
  rotulo: string;
  /** o que vai para o CRM, igual nos dois idiomas */
  rotuloPt: string;
  exemplo: string;
  tipo: TipoCampo;
  obrigatorio: boolean;
  opcoes: { valor: string; label: string }[];
};
export type Formulario = { textos: Record<string, string>; campos: CampoForm[] };
export type CampoExtra = { chave: string; rotulo: string; valor: string };

type CampoCodigo = { chave: string; tipo: TipoCampo; rotulo: string; exemplo: string; opcoes?: { valor: string; label: string }[] };
type Codigo = { label: string; help: string; ajuda?: string; textos: [chave: string, rotulo: string, max: number, valor: string][]; campos: CampoCodigo[] };

const campo = (chave: string, tipo: TipoCampo, rotulo: string, exemplo = "", opcoes?: string[]): CampoCodigo =>
  ({ chave, tipo, rotulo, exemplo, opcoes: opcoes?.map((o) => ({ valor: o, label: o })) });

const MOTIVO = campo("motivo", "escolha", "Motivo do contato", "Selecione o motivo", MOTIVOS_CONTATO.map((m) => m.valor));
const ESTADO = campo("estado", "escolha", "Estado", "UF", ESTADOS_BR);
const CIDADE = campo("cidade", "texto", "Cidade", "Sua cidade");
const DDI = "Em português, o telefone já começa com +55. Em espanhol, o estado é escrito, sem lista.";

const FORMULARIOS: Record<ChaveFormulario, Codigo> = {
  contato: {
    label: "Formulário da página Contato",
    help: "Páginas /contato e /es/contacto. Depois do envio, o WhatsApp abre com os dados da pessoa.",
    ajuda: `As opções de "Motivo do contato" também são os botões do topo da página. ${DDI}`,
    textos: [
      ["pagina_titulo", "Título da página", 80, "Como podemos ajudar?"],
      ["pagina_texto", "Texto abaixo do título da página", 200, "Escolha o motivo do contato e fale com nosso time pelo WhatsApp."],
      ["titulo", "Título do formulário", 80, "Fale com um atendente"],
      ["botao", "Botão de enviar", 40, "Ir para o WhatsApp"],
      ["ok_texto", "Mensagem depois do envio", 160, "Dados enviados! Abrindo o WhatsApp…"],
    ],
    campos: [
      campo("nome", "texto", "Nome completo", "Digite seu nome"), campo("email", "email", "E-mail", "voce@exemplo.com"),
      campo("telefone", "telefone", "WhatsApp", "+55 (00) 00000-0000"), MOTIVO, ESTADO, CIDADE,
    ],
  },
  popup_contato: {
    label: "Janela de contato e WhatsApp",
    help: "Abre nos botões de contato e de WhatsApp do site inteiro.",
    ajuda: DDI,
    textos: [
      ["selo", "Selo acima do título", 40, "Atendimento Fast"],
      ["titulo", "Título", 80, "Fale com a gente pelo WhatsApp"],
      ["botao", "Botão de enviar", 40, "Ir para o WhatsApp"],
      ["ok_texto", "Mensagem depois do envio", 160, "Enviado com sucesso!"],
    ],
    campos: [
      campo("nome", "texto", "Nome completo", "Digite seu nome"), campo("email", "email", "E-mail", "voce@exemplo.com"),
      campo("telefone", "telefone", "WhatsApp", "(21) 98765-4321"), MOTIVO, ESTADO, CIDADE,
    ],
  },
  popup_produto: {
    label: "Janela \"Tenho interesse\" dos produtos",
    help: "Abre nos botões de interesse das páginas de produto. O produto escolhido vai junto com o contato.",
    ajuda: "Os nomes dos campos aparecem aqui quando algum deles é novo ou foi renomeado; antes disso, só o texto dentro do campo.",
    textos: [
      ["titulo", "Título", 80, "Tenho interesse"],
      ["botao", "Botão de enviar", 40, "Enviar interesse"],
    ],
    campos: [
      campo("nome", "texto", "Nome completo", "Digite seu nome..."), campo("email", "email", "E-mail", "Qual seu melhor e-mail?"),
      campo("telefone", "telefone", "WhatsApp", "(21) 98765-4321"),
    ],
  },
  newsletter: {
    label: "Newsletter do rodapé",
    help: "Faixa de ofertas por e-mail, no fim de todas as páginas.",
    ajuda: "O e-mail é fixo na faixa. Os campos novos aparecem na janela de confirmação, antes do envio.",
    textos: [
      ["selo", "Selo acima do título", 40, "Newsletter Fast"],
      ["titulo", "Título", 80, "Receba as ofertas da Fast por e-mail"],
      ["botao", "Botão da faixa", 40, "Cadastrar e-mail"],
      ["confirma_titulo", "Título da janela de confirmação", 80, "Confirme e receba novidades da Fast"],
      ["ok_texto", "Mensagem depois do envio", 160, "Perfeito, enviado com sucesso!"],
    ],
    campos: [campo("email", "email", "Seu e-mail para newsletter", "Digite seu e-mail")],
  },
  franquia: {
    label: "Formulário de franquia",
    help: "Páginas de franquia (empresário, do setor e Fast Loja). O contato chega igual ao do site de Franquias.",
    ajuda: "Em espanhol, a lista de estados ganha a opção \"Outro país\".",
    textos: [["botao", "Botão de enviar", 60, "Quero receber a apresentação"]],
    campos: [
      campo("nome", "texto", "Nome completo"), campo("telefone", "telefone", "WhatsApp com DDD", "(11) 99999-9999"), campo("email", "email", "E-mail"),
      campo("capital", "escolha", "Capital disponível para investir", "Selecione uma faixa", ["A partir de R$ 300 mil", "De R$ 300 mil a R$ 500 mil", "Acima de R$ 500 mil"]),
      campo("cidade", "texto", "Cidade de interesse"), campo("estado", "escolha", "Estado", "Selecione o estado", ESTADOS_BR),
    ],
  },
  lgpd: {
    label: "Formulário da Central LGPD",
    help: "Páginas /politicas/lgpd e /es/politicas/lgpd. Os pedidos chegam por e-mail à equipe de Privacidade.",
    textos: [
      ["botao", "Botão de enviar", 40, "Enviar solicitação"],
      ["ok_titulo", "Título depois do envio", 80, "Solicitação enviada com sucesso!"],
      ["ok_texto", "Texto depois do envio", 300, "Sua solicitação foi registrada e será analisada pela nossa equipe de Privacidade. Veja o que acontece agora:"],
    ],
    campos: [
      campo("nome", "texto", "Nome completo", "Seu nome completo"), campo("email", "email", "E-mail", "seuemail@exemplo.com"),
      {
        chave: "tipo_solicitacao", tipo: "escolha", rotulo: "Tipo de solicitação", exemplo: "",
        // `valor` é o que a equipe de Privacidade recebe, sempre em português
        opcoes: [
          { valor: "Acesso / Confirmação de Dados", label: "Acesso / Confirmação" },
          { valor: "Retificação de Dados", label: "Retificação" },
          { valor: "Exclusão / Eliminação de Dados", label: "Exclusão / Eliminação" },
          { valor: "Portabilidade de Dados", label: "Portabilidade" },
          { valor: "Revogação de Consentimento / Opt-out", label: "Revogação de consentimento / Opt-out" },
          { valor: "Informações sobre Compartilhamento de Dados", label: "Informações e compartilhamentos" },
        ],
      },
      campo("mensagem", "texto_longo", "Detalhes da solicitação", "Descreva sua solicitação e, se possível, indique o e-mail/telefone que você utilizou no contato ou newsletter."),
    ],
  },
};

const ehObjeto = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const limpo = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const linhas = (v: unknown) => limpo(v).split("\n").map((o) => o.trim()).filter(Boolean);
const paraCms = (c: CampoCodigo): Record<string, unknown> => ({
  chave: c.chave, rotulo: c.rotulo, exemplo: c.exemplo, tipo: c.tipo, opcoes: (c.opcoes ?? []).map((o) => o.label).join("\n"), obrigatorio: "sim",
});

export const SECOES_FORMULARIOS = (Object.keys(FORMULARIOS) as ChaveFormulario[]).map((key) => {
  const f = FORMULARIOS[key];
  return {
    key, label: f.label, help: f.help,
    fields: [
      ...f.textos.map(([k, label, max, valor]) => ({ key: k, label, type: max > 100 ? "textarea" as const : "text" as const, default: valor, max, translate: true })),
      {
        key: "campos", label: "Campos", type: "list" as const, form: true as const, item_label: "Campo", item_title: "rotulo", max_items: 20,
        help: `Pelo menos um campo de e-mail ou telefone precisa ser obrigatório. ${f.ajuda ?? ""}`.trim(),
        fields: [
          { key: "chave", label: "Nome interno", type: "hidden" as const },
          { key: "rotulo", label: "Nome do campo", type: "text" as const, max: 80, translate: true },
          { key: "exemplo", label: "Texto dentro do campo", type: "text" as const, max: 160, translate: true, help: "O que aparece antes de a pessoa escrever. Pode ficar vazio." },
          { key: "tipo", label: "Tipo", type: "select" as const, options: TIPOS },
          { key: "opcoes", label: "Opções", type: "textarea" as const, max: 1500, translate: true, help: "Uma por linha. Em espanhol, use a mesma quantidade e a mesma ordem. Uma opção nova ou renomeada chega no CRM com o texto em português." },
          { key: "obrigatorio", label: "Obrigatório", type: "select" as const, options: [{ value: "nao", label: "Não" }, { value: "sim", label: "Sim" }] },
        ],
        default: f.campos.map(paraCms),
      },
    ],
  };
});

type Pagina = { pt?: Record<string, Record<string, unknown>>; es?: Record<string, Record<string, unknown>> } | null;

/** Um formulário pronto para a tela. `t` é o dicionário da página (useIdioma). */
export function montarFormulario(cms: Pagina, chave: ChaveFormulario, idioma: Idioma, t: (pt: string) => string): Formulario {
  const codigo = FORMULARIOS[chave];
  const salvo = cms?.pt?.[chave] ?? {};
  const salvoEs = (idioma === "es" && cms?.es?.[chave]) || {};
  const noIdioma = (pt: string, es: unknown) => (idioma === "pt" ? pt : limpo(es) || (pt && t(pt)));

  const textos = Object.fromEntries(codigo.textos.map(([k, , , valor]) => [k, noIdioma(limpo(salvo[k]) || valor, salvoEs[k])]));

  const monta = (itens: unknown[], itensEs: unknown): CampoForm[] => itens.flatMap((bruto, i) => {
    const item = ehObjeto(bruto) ? bruto : {};
    const es = Array.isArray(itensEs) && ehObjeto(itensEs[i]) ? itensEs[i] : {};
    const nome = limpo(item.chave);
    const rotuloPt = limpo(item.rotulo);
    if (!nome || !rotuloPt) return [];
    const original = codigo.campos.find((c) => c.chave === nome);
    const opcoesPt = linhas(item.opcoes);
    const opcoesEs = linhas(es.opcoes);
    const pronto: CampoForm = {
      chave: nome, original: Boolean(original), renomeado: rotuloPt !== original?.rotulo, rotuloPt,
      rotulo: noIdioma(rotuloPt, es.rotulo), exemplo: noIdioma(limpo(item.exemplo), es.exemplo),
      tipo: TIPOS.some((x) => x.value === item.tipo) ? item.tipo as TipoCampo : "texto",
      obrigatorio: item.obrigatorio === "sim",
      opcoes: opcoesPt.map((texto, n) => ({
        valor: original?.opcoes?.find((o) => o.label === texto)?.valor ?? texto,
        label: noIdioma(texto, opcoesEs.length === opcoesPt.length ? opcoesEs[n] : ""),
      })),
    };
    // quem escreve em espanhol pode não ser do Brasil: o estado é texto livre ou tem "Outro país"
    if (idioma === "es" && original && nome === "estado" && pronto.tipo === "escolha") {
      if (chave === "franquia") pronto.opcoes.push({ valor: "Outro país", label: t("Outro país") });
      else Object.assign(pronto, { tipo: "texto", opcoes: [], exemplo: limpo(es.exemplo) || t("Sua região") });
    }
    return [pronto];
  }).slice(0, 20);

  const padrao = codigo.campos.map(paraCms);
  let campos = monta(Array.isArray(salvo.campos) ? salvo.campos : padrao, salvoEs.campos);
  if (chave === "newsletter") {
    // a faixa é o próprio e-mail: ele não sai nem vira opcional
    const email = campos.find((c) => c.original) ?? monta(padrao, null)[0];
    campos = [{ ...email, tipo: "email", obrigatorio: true }, ...campos.filter((c) => !c.original)];
  }
  // Sem e-mail nem telefone obrigatório ninguém responde o contato: aí valem os campos do código.
  if (!campos.some((c) => c.obrigatorio && (c.tipo === "email" || c.tipo === "telefone"))) campos = monta(padrao, null);
  return { textos, campos };
}

/* ---------- regras dos campos ---------- */

/** Dígitos do telefone; em português, sem o 55 do país (que o DDD 55, do RS, não perde). */
export function digitosDoTelefone(valor: string, idioma: Idioma): string {
  let d = valor.replace(/\D/g, "");
  if (idioma === "es") return d.slice(0, 15);
  if (valor.trim().startsWith("+55")) d = d.slice(2);
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  return d.slice(0, 11);
}

/** Telefone enquanto a pessoa digita: +55 (21) 98765-4321 em português, +código do país em espanhol. */
export function telefoneDigitado(valor: string, idioma: Idioma): string {
  const d = digitosDoTelefone(valor, idioma);
  if (idioma === "es") return d ? `+${d}` : "";
  const resto = d.slice(2);
  if (!d) return "+55";
  if (!resto) return `+55 (${d})`;
  const corte = resto.length > 8 ? 5 : 4;
  return `+55 (${d.slice(0, 2)}) ${resto.length > corte ? `${resto.slice(0, corte)}-${resto.slice(corte)}` : resto}`;
}

/** Resposta sem espaços sobrando; um telefone só com o +55 ainda está vazio. */
export function resposta(c: CampoForm, valores: Record<string, string>, idioma: Idioma): string {
  const v = (valores[c.chave] ?? "").trim();
  return c.tipo === "telefone" && !digitosDoTelefone(v, idioma) ? "" : v;
}

/** A resposta serve? */
export function respostaOk(c: CampoForm, valores: Record<string, string>, idioma: Idioma): boolean {
  const v = resposta(c, valores, idioma);
  if (!v) return !c.obrigatorio;
  if (c.tipo === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  if (c.tipo === "telefone") return digitosDoTelefone(v, idioma).length >= (idioma === "es" ? 8 : 10);
  if (c.original && c.chave === "mensagem") return v.length >= 10;
  if (c.original && (c.tipo === "texto" || c.tipo === "texto_longo")) return v.length > 1;
  return true;
}

/** Respostas dos campos criados no CMS, como vão para o CRM. */
export function respostasExtras(campos: CampoForm[], valores: Record<string, string>, idioma: Idioma): CampoExtra[] {
  return campos.filter((c) => !c.original).map((c) => ({
    chave: c.chave, rotulo: c.rotuloPt, valor: resposta(c, valores, idioma) || (c.tipo === "caixa" ? "Não" : ""),
  }));
}

/** Resposta de um campo do código, "" se ele foi tirado do formulário. */
export function respostaDe(chave: string, campos: CampoForm[], valores: Record<string, string>, idioma: Idioma): string {
  const c = campos.find((x) => x.original && x.chave === chave);
  return c ? resposta(c, valores, idioma) : "";
}

/** Código do envio: o mesmo ao tentar de novo com os mesmos dados, outro se algo mudar. */
export function novoEnvio(guardado: { de: string; id: string }, dados: unknown): { de: string; id: string } {
  const de = JSON.stringify(dados);
  if (guardado.id && guardado.de === de) return guardado;
  return { de, id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}` };
}
