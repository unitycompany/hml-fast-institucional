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

const MODELOS = [
  {
    id: "franquia_modelo_fast_loja",
    href: PAGINA_FRANQUIA_FAST_LOJA,
    externo: false,
    icon: StorefrontIcon,
    titulo: "Franquia de loja de materiais de construção",
    marca: "Fast Loja",
    texto: "Opere uma loja de materiais para construção a seco com a marca Fast e suporte comercial, técnico e operacional da rede.",
    acao: "Conhecer a franquia Fast Loja",
  },
  {
    id: "franquia_modelo_steel_conecta",
    href: LINKS_GRUPO.steelConecta,
    externo: true,
    icon: HardHatIcon,
    titulo: "Franquia de prestação de serviços",
    marca: "Steel Conecta",
    texto: "Empreenda na execução de obras em Steel Frame com formação técnica e suporte comercial e operacional.",
    acao: "Conhecer a franquia Steel Conecta",
  },
];

const NUMEROS = [
  { valor: "+45", titulo: "unidades no Brasil", nota: "maior rede de construção a seco do país" },
  { valor: "25", titulo: "anos de expertise", nota: "no setor de construção civil" },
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
          <p className="franquia__lead">{t("Conheça as opções para operar uma loja de materiais ou empreender na execução de obras.")}</p>
        </header>
        <div className="franquia__perfis">
          {MODELOS.map(({ id, href, externo, icon: Icone, titulo, marca, texto, acao }) => (
            <Link
              className="franquia__perfil"
              key={id}
              href={rota(href)}
              target={externo ? "_blank" : undefined}
              rel={externo ? "noopener noreferrer" : undefined}
              data-cta={id}
              aria-labelledby={`${id}-titulo ${id}-marca`}
              aria-describedby={`${id}-texto`}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                if (!externo) {
                  trackCta(id, rota(href), "franquia_modelos", acao);
                  return;
                }
                event.preventDefault();
                openWithUtm(href, "_blank", "noopener,noreferrer", { id, local: "franquia_modelos", label: acao });
              }}
            >
              <span className="franquia__perfil-icone" aria-hidden="true"><Icone /></span>
              <p className="franquia__modelo-marca" id={`${id}-marca`}>{t(marca)}</p>
              <h2 className="franquia__perfil-titulo" id={`${id}-titulo`}>{t(titulo)}</h2>
              <p className="franquia__perfil-texto" id={`${id}-texto`}>{t(texto)}</p>
              <span className="franquia__perfil-acao" aria-hidden="true">{t(acao)}</span>
            </Link>
          ))}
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
