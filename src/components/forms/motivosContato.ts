// Dados do atendimento do pré-vendas, usados no /contato e no pop-up que abre antes do WhatsApp.
// "valor" é o que vai para o CRM (sempre em português); "curto" é o rótulo das pílulas do /contato.

export const MOTIVOS_CONTATO = [
    { id: "varejo", valor: "Comprar produtos no varejo", curto: "Varejo" },
    { id: "atacado", valor: "Comprar produtos no atacado", curto: "Atacado" },
    { id: "casas", valor: "Comprar casas ou chalés", curto: "Casas e chalés" },
    { id: "franquia", valor: "Ser um franqueado", curto: "Franquia" },
    { id: "outro", valor: "Outro motivo", curto: "Outro" },
] as const;

export const ESTADOS_BR = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
    "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];

/** Motivo já marcado conforme a página de onde a pessoa veio (pt ou /es). Vazio = a pessoa escolhe. */
export function motivoPelaPagina(caminho: string): string {
    const p = caminho.toLowerCase();
    if (p.startsWith("/atacado") || p.startsWith("/es/mayorista")) return "Comprar produtos no atacado";
    if (p.startsWith("/fast-homes-build") || p.startsWith("/es/fast-homes-build")) return "Comprar casas ou chalés";
    if (p.startsWith("/virar-franqueado-fast") || p.startsWith("/es/franquicia")) return "Ser um franqueado";
    return "";
}

/** Mensagem que já chega pronta no WhatsApp do atendimento. */
export function mensagemWhatsApp(
    idioma: string,
    dados: { nome: string; cidade: string; estado: string; motivo: string },
): string {
    // um campo tirado do formulário no CMS sai também da frase
    const local = [dados.cidade.trim(), dados.estado.trim()].filter(Boolean).join(" - ");
    const nome = dados.nome.trim();
    return idioma === "es"
        ? `¡Hola!${nome ? ` Soy ${nome}${local ? `, de ${local}` : ""}.` : ""} Completé el formulario del sitio de Fast${dados.motivo ? ` y quiero hablar sobre: ${dados.motivo}` : ""}.`
        : `Olá!${nome ? ` Sou ${nome}${local ? `, de ${local}` : ""}.` : ""} Preenchi o formulário do site da Fast${dados.motivo ? ` e quero falar sobre: ${dados.motivo}` : ""}.`;
}

/** Dados do lead para acrescentar à mensagem que o botão já tinha (mantém o contexto da página). */
export function dadosDoLead(
    idioma: string,
    dados: { nome: string; cidade: string; estado: string; motivo: string },
): string {
    const local = [dados.cidade.trim(), dados.estado.trim()].filter(Boolean).join(" - ");
    const [n, c] = idioma === "es" ? ["Nombre", "Ciudad"] : ["Nome", "Cidade"];
    return [[n, dados.nome.trim()], [c, local], ["Motivo", dados.motivo]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
}

/** Monta o link do WhatsApp: mantém o número e a mensagem original e acrescenta "extra" no fim. */
export function whatsComMensagem(url: string, texto: string, modo: "trocar" | "acrescentar" = "trocar"): string {
    try {
        const u = new URL(url);
        if (!/(^|\.)wa\.me$|api\.whatsapp\.com$|web\.whatsapp\.com$/.test(u.hostname)) return url;
        const original = u.searchParams.get("text") || "";
        if (modo === "acrescentar" && original) texto = `${original}\n\n${texto}`;
        u.searchParams.delete("text");
        const resto = u.searchParams.toString();
        // encodeURIComponent (espaço vira %20, não "+"), que é o que o WhatsApp lê sem erro
        u.search = `${resto ? resto + "&" : ""}text=${encodeURIComponent(texto)}`;
        return u.toString();
    } catch {
        return url;
    }
}
