"use client";

import Link from "next/link";
import { HardHatIcon, StorefrontIcon } from "@phosphor-icons/react/dist/ssr";
import { LINKS_GRUPO, PAGINA_FRANQUIA_FAST_LOJA } from "@/components/layout/_data/menuPrincipal";
import PublicImage from "@/components/ui/PublicImage";
import { openWithUtm } from "@/components/utm/UtmPersist";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { FranquiaLayout } from "./_components/FranquiaLayout";
import { FRANQUIA_ES } from "./es";

type Modelo = {
  id: string;
  href: string;
  externo: boolean;
  icon: typeof StorefrontIcon;
  marca: string;
  logo: { src: string; alt: string; largura: number; altura: number };
  foto: { src: string; alt: string };
  tipo: string;
  titulo: string;
  resumo: string;
  paraQuem: string;
  itensTitulo: string;
  itens: string[];
  numeros: { valor: string; rotulo: string }[];
  acao: string;
};

/* Textos e números já publicados pela Fast: páginas de perfil da Fast Loja (/virar-franqueado-fast/...)
   e site da Steel Conecta (steelconecta.com.br). Não acrescentar dado que não esteja publicado. */
const MODELOS: Modelo[] = [
  {
    id: "franquia_modelo_fast_loja",
    href: PAGINA_FRANQUIA_FAST_LOJA,
    externo: false,
    icon: StorefrontIcon,
    marca: "Fast Loja",
    logo: { src: "/ecosystem/logo-v2-fast-sistemas-construtivos.svg", alt: "Fast Sistemas Construtivos", largura: 120, altura: 60 },
    foto: { src: "/others/fachada-loja-fast-desktop.webp", alt: "Fachada de uma loja Fast Sistemas Construtivos" },
    tipo: "Franquia de loja de materiais de construção",
    titulo: "Tenha a sua loja de construção a seco",
    resumo: "Sua unidade vende materiais para Drywall, Steel Frame e acústica com a marca Fast, compra direto da fábrica e conta com o suporte comercial, técnico e operacional da rede.",
    paraQuem: "Para empresários que querem diversificar e para quem já trabalha com obras ou materiais e quer abrir a própria loja.",
    itensTitulo: "O que está incluso",
    itens: [
      "Uso da marca Fast com território definido",
      "Estoque inicial comprado direto da fábrica",
      "Fachada, layout e campanha de inauguração",
      "Treinamentos de gestão e capacitação técnica da equipe",
      "12 meses sem royalties e fundo de propaganda",
    ],
    numeros: [
      { valor: "R$ 300 mil", rotulo: "investimento inicial total" },
      { valor: "15 meses", rotulo: "retorno médio do investimento" },
      { valor: "90 dias", rotulo: "aproximadamente para inaugurar" },
    ],
    acao: "Conhecer a franquia Fast Loja",
  },
  {
    id: "franquia_modelo_steel_conecta",
    href: LINKS_GRUPO.steelConecta,
    externo: true,
    icon: HardHatIcon,
    marca: "Steel Conecta",
    logo: { src: "/ecosystem/logo-steelconecta-black.webp", alt: "Steel Conecta", largura: 120, altura: 60 },
    foto: { src: "/others/obra-de-steel-frame.webp", alt: "Estrutura em Steel Frame durante uma obra" },
    tipo: "Franquia de prestação de serviços",
    titulo: "Tenha a sua empresa de execução de obras",
    resumo: "Você executa obras em Steel Frame, Drywall e fachadas com o método, a engenharia e o fornecimento do Grupo Fast, e recebe clientes gerados pelo marketing da rede.",
    paraQuem: "Para montadores, instaladores e profissionais de obra que querem deixar de só executar e passar a ter a própria empresa.",
    itensTitulo: "Frentes de faturamento",
    itens: [
      "Execução de obras: reforma, ampliação e obra completa",
      "Consultoria técnica: vistoria, análise de projeto e laudo",
      "Manutenção de estruturas em Steel Frame",
      "Retrofit de edificações existentes",
      "Bonificação e indicação na compra de materiais",
    ],
    numeros: [
      { valor: "+24", rotulo: "módulos de formação na Fast Academy" },
      { valor: "4", rotulo: "etapas até a certificação" },
      { valor: "5", rotulo: "frentes de faturamento" },
    ],
    acao: "Conhecer a franquia Steel Conecta",
  },
];

/* Comparativo rápido para a pessoa decidir o caminho. */
const COMPARATIVO: { criterio: string; loja: string; conecta: string }[] = [
  { criterio: "O negócio", loja: "Loja física de materiais", conecta: "Empresa de execução de obras" },
  { criterio: "Você vende", loja: "Materiais para Drywall, Steel Frame e acústica", conecta: "Serviços de obra, reforma, manutenção e consultoria" },
  { criterio: "Estrutura", loja: "Ponto comercial e equipe a partir de 3 pessoas", conecta: "Operação em sete etapas, com contratos, cronogramas e checklists prontos" },
  { criterio: "Formação", loja: "Treinamento em gestão e capacitação técnica da equipe", conecta: "Fast Academy, imersão prática, mentoria em campo e certificação" },
  { criterio: "Apoio da rede", loja: "Compra direto da fábrica, marketing e central de suporte", conecta: "Leads gerados pela rede, engenharia, logística e material direto da fábrica" },
];

const NUMEROS = [
  { valor: "+45", titulo: "unidades no Brasil", nota: "maior rede de construção a seco do país" },
  { valor: "+26", titulo: "anos de expertise", nota: "no setor de construção civil" },
  { valor: "1,5 mi", titulo: "de m² de placas por mês", nota: "maior compradora de placas do Brasil" },
  { valor: "15", titulo: "meses de payback médio", nota: "com casos registrados em 6 meses" },
];

export default function VirarFranqueadoPage() {
  const { t, rota } = useIdioma(FRANQUIA_ES);
  return (
    <FranquiaLayout>
      <section className="franquia__modelos" id="modelos-de-franquia" aria-labelledby="franquia-titulo">
        <header className="franquia__hero">
          <p className="franquia__eyebrow">{t("Franquias do Grupo Fast")}</p>
          <h1 className="franquia__title" id="franquia-titulo">{t("Escolha seu modelo de franquia")}</h1>
          <p className="franquia__lead fast-lead">{t("Conheça as opções para operar uma loja de materiais ou empreender na execução de obras.")}</p>
        </header>
        <div className="modelos">
          {MODELOS.map((m) => {
            const Icone = m.icon;
            const destino = m.externo ? m.href : rota(m.href);
            return (
              <article className={`modelo fast-card modelo--${m.externo ? "conecta" : "loja"}`} key={m.id} aria-labelledby={`${m.id}-titulo`}>
                <div className="modelo__foto">
                  <PublicImage src={m.foto.src} alt={t(m.foto.alt)} fill sizes="(max-width: 900px) 100vw, 540px" />
                  <span className="modelo__logo">
                    <PublicImage src={m.logo.src} alt={t(m.logo.alt)} width={m.logo.largura} height={m.logo.altura} />
                  </span>
                </div>
                <div className="modelo__corpo">
                  <p className="modelo__tipo">
                    <Icone aria-hidden="true" />
                    <span>{t(m.marca)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(m.tipo)}</span>
                  </p>
                  <h2 className="modelo__titulo" id={`${m.id}-titulo`}>{t(m.titulo)}</h2>
                  <p className="modelo__resumo">{t(m.resumo)}</p>
                  <p className="modelo__para-quem">
                    <strong>{t("Para quem é")}</strong>
                    {t(m.paraQuem)}
                  </p>
                  <ul className="modelo__numeros">
                    {m.numeros.map((n) => (
                      <li key={n.rotulo}>
                        <span className="modelo__numero-valor">{t(n.valor)}</span>
                        <span className="modelo__numero-rotulo">{t(n.rotulo)}</span>
                      </li>
                    ))}
                  </ul>
                  <h3 className="modelo__itens-titulo">{t(m.itensTitulo)}</h3>
                  <ul className="modelo__itens">
                    {m.itens.map((i) => <li key={i}>{t(i)}</li>)}
                  </ul>
                  <Link
                    className="franquia__perfil-acao modelo__acao"
                    href={destino}
                    target={m.externo ? "_blank" : undefined}
                    rel={m.externo ? "noopener noreferrer" : undefined}
                    data-cta={m.id}
                    onClick={(event) => {
                      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                      if (!m.externo) {
                        trackCta(m.id, destino, "franquia_modelos", m.acao);
                        return;
                      }
                      event.preventDefault();
                      openWithUtm(m.href, "_blank", "noopener,noreferrer", { id: m.id, local: "franquia_modelos", label: m.acao });
                    }}
                  >
                    {t(m.acao)}
                    {m.externo && <span className="sr-only">{t("(abre em nova aba)")}</span>}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="comparativo">
          <h2 className="comparativo__titulo fast-section-title">{t("Qual modelo combina com você?")}</h2>
          <div className="comparativo__tabela" role="table" aria-label={t("Comparativo entre Fast Loja e Steel Conecta")}>
            <div className="comparativo__linha comparativo__linha--cabecalho" role="row">
              <span role="columnheader"><span className="sr-only">{t("Critério")}</span></span>
              <span role="columnheader">{t("Fast Loja")}</span>
              <span role="columnheader">{t("Steel Conecta")}</span>
            </div>
            {COMPARATIVO.map((c) => (
              <div className="comparativo__linha" role="row" key={c.criterio}>
                <span role="rowheader">{t(c.criterio)}</span>
                <span role="cell" data-modelo={t("Fast Loja")}>{t(c.loja)}</span>
                <span role="cell" data-modelo={t("Steel Conecta")}>{t(c.conecta)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <figure className="franquia__foto">
        <PublicImage
          src="/franchising/fachada-de-uma-franquia-da-fast-sistemas-construtivos.webp"
          alt={t("Fachada de uma loja franqueada Fast Sistemas Construtivos")}
          fill
          sizes="(max-width: 1280px) 100vw, 1200px"
        />
      </figure>

      <ul className="franquia__numeros" aria-label={t("A Fast Loja em números")}>
        {NUMEROS.map((n) => (
          <li key={n.titulo} className="franquia__numero">
            <span className="franquia__numero-valor">{t(n.valor)}</span>
            <span className="franquia__numero-titulo">{t(n.titulo)}</span>
            <span className="franquia__numero-nota">{t(n.nota)}</span>
          </li>
        ))}
      </ul>

      <p className="franquia__aviso">
        {t("Esta página é material publicitário e não constitui oferta de franquia. As condições completas constam da Circular de Oferta de Franquia, entregue com no mínimo 10 dias de antecedência da assinatura de qualquer contrato ou pagamento, nos termos da Lei 13.966/2019.")}
      </p>
    </FranquiaLayout>
  );
}
