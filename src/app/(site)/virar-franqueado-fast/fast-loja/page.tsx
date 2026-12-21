"use client";

import Link from "next/link";
import { BriefcaseIcon, GraduationCapIcon } from "@phosphor-icons/react/dist/ssr";
import { PAGINA_FRANQUEADO } from "@/components/layout/_data/menuPrincipal";
import PublicImage from "@/components/ui/PublicImage";
import { useIdioma } from "@/i18n/useIdioma";
import { trackCta } from "@/utils/cta";
import { FranquiaLayout } from "../_components/FranquiaLayout";
import { FRANQUIA_ES } from "../es";

const PERFIS = [
  {
    id: "franquia_perfil_empresario",
    href: `${PAGINA_FRANQUEADO}/empresario`,
    icon: BriefcaseIcon,
    titulo: "Já sou empresário",
    texto: "Para quem já tem um negócio e quer diversificar com uma loja de materiais de construção.",
    acao: "Quero investir",
  },
  {
    id: "franquia_perfil_do_setor",
    href: `${PAGINA_FRANQUEADO}/do-setor`,
    icon: GraduationCapIcon,
    titulo: "Já sou do setor",
    texto: "Para quem trabalha com obras ou materiais e quer usar essa experiência para abrir a própria loja.",
    acao: "Quero empreender",
  },
];

export default function FranquiaFastLojaPage() {
  const { t, rota } = useIdioma(FRANQUIA_ES);

  return (
    <FranquiaLayout>
      <header className="franquia__hero">
        <p className="franquia__eyebrow">{t("Franquia de loja de materiais de construção")}</p>
        <h1 className="franquia__title">{t("Abra uma franquia Fast Loja")}</h1>
        <p className="franquia__lead fast-lead">
          {t("Leve uma loja especializada em materiais para construção a seco à sua região. Escolha seu perfil para conhecer o investimento e consultar a disponibilidade na sua cidade.")}
        </p>
      </header>

      <nav className="franquia__perfis" aria-label={t("Escolha o seu perfil")}>
        {PERFIS.map(({ id, href, icon: Icone, titulo, texto, acao }) => {
          const destino = rota(href);
          return (
            <Link
              className="franquia__perfil"
              key={id}
              href={destino}
              data-cta={id}
              aria-labelledby={`${id}-titulo`}
              aria-describedby={`${id}-texto`}
              onClick={() => trackCta(id, destino, "franquia_perfis", acao)}
            >
              <span className="franquia__perfil-icone" aria-hidden="true"><Icone /></span>
              <h2 className="franquia__perfil-titulo" id={`${id}-titulo`}>{t(titulo)}</h2>
              <p className="franquia__perfil-texto" id={`${id}-texto`}>{t(texto)}</p>
              <span className="franquia__perfil-acao" aria-hidden="true">{t(acao)}</span>
            </Link>
          );
        })}
      </nav>

      <figure className="franquia__foto fast-media">
        <PublicImage
          src="/franchising/fachada-de-uma-franquia-da-fast-sistemas-construtivos.webp"
          alt={t("Fachada de uma loja franqueada Fast Sistemas Construtivos")}
          fill
          sizes="(max-width: 1280px) 100vw, 1200px"
        />
      </figure>

      <section className="franquia__sobre" aria-labelledby="fast-loja-sobre">
        <h2 className="franquia__perfil-titulo" id="fast-loja-sobre">{t("Como funciona a Fast Loja")}</h2>
        <p className="franquia__lead fast-lead">
          {t("Sua unidade comercializa materiais para Drywall, Steel Frame e soluções acústicas. A rede Fast apoia a implantação e a operação da loja com orientação comercial, treinamento em gestão e capacitação sobre os produtos.")}
        </p>
      </section>

      <p className="franquia__aviso">
        {t("Esta página é material publicitário e não constitui oferta de franquia. As condições completas constam da Circular de Oferta de Franquia, entregue com no mínimo 10 dias de antecedência da assinatura de qualquer contrato ou pagamento, nos termos da Lei 13.966/2019.")}
      </p>
    </FranquiaLayout>
  );
}
