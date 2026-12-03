/* /llms.txt — resumo do site em texto simples para IAs (padrão llmstxt.org).
   Gerado na publicação a partir dos dados do próprio site (menu, lojas e blog): não editar à mão.
   Só usa informações já publicadas no site. */

import { MENU_PRINCIPAL, LINKS_GRUPO, visiveis } from "@/components/layout/_data/menuPrincipal";
import { getAllPosts } from "@/app/(site)/blog/_data/posts";
import { absoluteUrl } from "@/app/seo";
import { lojasParaSeo, linkDaLoja, telefoneE164 } from "@/app/_seo/lojasSchema";

export const dynamic = "force-static";

const PAGINAS: Array<[string, string, string]> = [
    ["/steel-frame", "Steel Frame", "Sistema construtivo em steel frame: perfis, fachadas e sistemas."],
    ["/steel-frame/perfis", "Perfis de Steel Frame", "Perfis de aço galvanizado para steel frame."],
    ["/steel-frame/fachadas", "Fachadas em Steel Frame", "Fachadas e vedações em steel frame."],
    ["/steel-frame/sistemas", "Sistemas de Steel Frame", "Sistemas construtivos em steel frame."],
    ["/drywall", "Drywall", "Paredes, forros, perfis e complementos para drywall."],
    ["/drywall/paredes", "Paredes de Drywall", "Paredes e divisórias em drywall."],
    ["/drywall/perfis", "Perfis de Drywall", "Perfis metálicos para drywall."],
    ["/drywall/complementos", "Complementos de Drywall", "Massas, fitas, parafusos e acessórios para drywall."],
    ["/acustica", "Acústica", "Isolamento e tratamento acústico."],
    ["/acustica/tratamento-acustico", "Tratamento Acústico", "Soluções de tratamento acústico de ambientes."],
    ["/acustica/tratamento-de-acustica", "Projeto Acústico", "Consultoria e projeto acústico."],
    ["/acustica/la-de-vidro", "Lã de Vidro", "Lã de vidro para isolamento térmico e acústico."],
    ["/acustica/la-de-rocha", "Lã de Rocha", "Lã de rocha para isolamento térmico e acústico."],
    ["/acustica/la-de-pet", "Lã de PET", "Lã de PET para isolamento acústico."],
    ["/forros-acusticos", "Forros Acústicos", "Forros acústicos: lã de vidro, mineral e drywall."],
    ["/forros-removiveis", "Forros Removíveis", "Forros removíveis de PVC e isopor (EPS)."],
    ["/esquadrias-de-pvc", "Esquadrias de PVC", "Janelas e portas de PVC."],
    ["/pisos-vinilicos", "Pisos Vinílicos", "Pisos vinílicos para obras residenciais e comerciais."],
    ["/quartzolit", "Quartzolit", "Produtos Quartzolit (Saint-Gobain)."],
    ["/atacado", "Fast Atacado", "Atendimento para lojistas e construtoras."],
    ["/calculadora-fast", "Calculadora Fast", "Calculadora de materiais para drywall, steel frame, forros e acústica."],
    ["/fidelidade-fast", "Fidelidade Fast", "Programa de fidelidade Fast."],
    ["/virar-franqueado-fast", "Seja um Franqueado", "Franquia Fast Sistemas Construtivos."],
    ["/sobre", "Sobre a Fast", "História, cultura e ecossistema do Grupo Fast."],
    ["/contato", "Contato", "Fale com a equipe Fast."],
];

export async function GET() {
    const lojas = await lojasParaSeo();
    const posts = [...getAllPosts()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    const solucoes = visiveis(MENU_PRINCIPAL.find((e) => e.id === "solucoes")?.itens ?? []);

    const porEstado = new Map<string, typeof lojas>();
    lojas.forEach((l) => porEstado.set(l.state, [...(porEstado.get(l.state) ?? []), l]));

    const linhas: string[] = [];
    linhas.push("# Fast Sistemas Construtivos");
    linhas.push("");
    linhas.push(
        "> Rede de lojas especializada em construção a seco no Brasil: drywall, steel frame, forros, acústica, " +
        "pisos vinílicos, esquadrias de PVC e produtos Saint-Gobain (Placo, Brasilit, Isover, Ecophon, Quartzolit). " +
        `Atende consumidores, profissionais, lojistas e construtoras, com ${lojas.length} lojas em ${porEstado.size} estados.`
    );
    linhas.push("");
    linhas.push(`Site: ${absoluteUrl("/")} · Versão em espanhol: ${absoluteUrl("/es/")} · Loja online: ${LINKS_GRUPO.lojaOnline}`);
    linhas.push("Atendimento: atendimento@fastsistemasconstrutivos.com.br · WhatsApp/telefone +55 21 99288-2282");
    linhas.push("");

    linhas.push("## Soluções");
    solucoes.forEach((s) => linhas.push(`- [${s.label}](${s.href.startsWith("http") ? s.href : absoluteUrl(s.href + "/")}): ${s.descricao ?? ""}`));
    linhas.push("");

    linhas.push("## Produtos e sistemas construtivos");
    PAGINAS.forEach(([href, nome, desc]) => linhas.push(`- [${nome}](${absoluteUrl(href + "/")}): ${desc}`));
    linhas.push("");

    linhas.push("## Lojas Fast (endereço, telefone e horário)");
    linhas.push(`Mapa e lista completa: ${absoluteUrl("/lojas/")}`);
    linhas.push("");
    [...porEstado.entries()].forEach(([uf, ls]) => {
        linhas.push(`### ${uf}`);
        ls.forEach((l) => {
            const partes = [
                l.addressLine1,
                `Tel./WhatsApp ${telefoneE164(l.phone)}`,
                l.hours ? `Seg a Sex ${l.hours}` : null,
                l.hoursWeekend ? `Sáb ${l.hoursWeekend}` : null,
            ].filter(Boolean);
            linhas.push(`- [Fast ${l.name}](${linkDaLoja(l)}): ${partes.join(" · ")}`);
        });
        linhas.push("");
    });

    linhas.push("## Blog (artigos)");
    posts.forEach((p) => linhas.push(`- [${p.title}](${absoluteUrl(`/blog/${p.slug}/`)}): ${p.excerpt}`));
    linhas.push("");

    return new Response(linhas.join("\n"), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
