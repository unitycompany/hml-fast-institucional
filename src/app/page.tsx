"use client";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import dynamic from "next/dynamic";
import { Fragment, type ReactNode } from "react";
import styled from "@emotion/styled";
import LazySection from "@/components/ui/LazySection";
import { LazyPartnershipsSection } from "@/components/ui/LazySections";
import { useIdioma } from "@/i18n/useIdioma";
import { HOME_ES } from "./es-home";
import { useConteudo } from "@/components/ConteudoCms";
import type { NomeSecao } from "@/content/editavel";

// Static hero fallback – rendered in the initial HTML for instant LCP.
// HeroSection (Swiper) loads on top once its JS chunk arrives.
function HeroFallback() {
  const { t } = useIdioma(HOME_ES);
  return (
    <section
      aria-label={t("Banner principal")}
      className="hero-fallback"
      style={{
        width: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="hero-fallback__skeleton noise" aria-busy="true" aria-live="polite">
        <span className="sr-only">{t("Carregando banner…")}</span>
        <div className="hero-fallback__loader" aria-hidden="true">
          <div className="hero-fallback__spinner" />
          <div className="hero-fallback__text">{t("Carregando…")}</div>
        </div>
      </div>
    </section>
  );
}

const Container = styled.div`
    width: 100%;
    /* 72px do cabeçalho fixo + 16px (o banner, .hero-ponta, sobe esses 16px e encosta no cabeçalho) */
    margin-top: var(--fast-top);
`

// Code-split HeroSection (Swiper + deps) – replaces the static fallback after hydration.
const HeroSection = dynamic(
  () => import("./(site)/_sections/home/HeroSection"),
  { loading: () => <HeroFallback /> }
);

// Code-split range so framer-motion stays out of the entry chunk
const Range = dynamic(() => import("./(site)/_components/Range"), {
  loading: () => <div style={{ minHeight: "120px" }} />,
});

// Lazy load componentes abaixo do fold para melhor performance
const RoutesSection = dynamic(() => import("./(site)/_sections/home/RoutesSection"), {
  loading: () => <div style={{ minHeight: "400px" }} />,
});
const AboutSection = dynamic(() => import("./(site)/_sections/home/AboutSection"), {
  loading: () => <div style={{ minHeight: "500px" }} />,
});
const EcosystemSection = dynamic(() => import("./(site)/_sections/home/EcosystemSection"), {
  loading: () => <div style={{ minHeight: "600px" }} />,
});
const ServicesSection = dynamic(() => import("./(site)/_sections/home/ServicesSection"), {
  loading: () => <div style={{ minHeight: "500px" }} />,
});
const ClientsSection = dynamic(() => import("./(site)/_sections/home/ClientsSection"), {
  loading: () => <div style={{ minHeight: "200px" }} />,
});
const ProductSalesCtaSection = dynamic(() => import("./(site)/_sections/home/ProductSalesCtaSection"), {
  loading: () => <div style={{ minHeight: "400px" }} />,
});

/** As partes da home abaixo do banner. A ordem vem do CMS (padrão: a de src/content/editavel.ts, que conta uma história:
    por onde começar → quem é a Fast → o grupo por trás → o que faz → chamada da loja → marcas → quem confia → conteúdo).
    LazySection: só monta ao se aproximar da tela. */
const SECOES: Record<NomeSecao, ReactNode> = {
  faixa: <Range />,
  caminhos: <RoutesSection />,
  sobre: <LazySection minHeight="500px"><AboutSection /></LazySection>,
  ecossistema: <LazySection minHeight="600px"><EcosystemSection /></LazySection>,
  servicos: <LazySection minHeight="500px"><ServicesSection /></LazySection>,
  loja: <LazySection minHeight="400px"><ProductSalesCtaSection /></LazySection>,
  parceiros: <LazySection minHeight="300px"><LazyPartnershipsSection /></LazySection>,
  // slot mantido para os relatórios do GTM
  faixa_loja: <ContextualCta kind="shop" slot="after-routes" />,
  clientes: <LazySection minHeight="200px"><ClientsSection /></LazySection>,
  blog: <LibraryHighlight />,
};

export default function Home() {
  const { t } = useIdioma(HOME_ES);
  const { ordem } = useConteudo();
  return (
    <Container>
      {/* o banner principal é imagem (arte com texto): o H1 da home fica só para leitores de tela e buscadores */}
      <h1 className="sr-only">{t("Fast Sistemas Construtivos: construção a seco com Steel Frame, Drywall e Acústica")}</h1>
      <style>{`
        .hero-fallback { aspect-ratio: 2000 / 667; height: auto; }
        /* celular com arte em pé: reserva a altura do banner (4:5, igual ao HeroSection), senão o banner cobre a seção de baixo */
        @media (max-width: 560px) {
          .hero-ponta:has(.banner__image--mobile), .hero-ponta:has(.banner__image--mobile) .hero-fallback { aspect-ratio: 4 / 5; }
        }

        /* banner principal de ponta a ponta da tela (sai da margem do container; a sobra lateral da
           barra de rolagem é cortada pelo overflow-x: clip do html/body), sem cantos arredondados */
        .hero-ponta { width: 100vw !important; margin-inline: calc(50% - 50vw); margin-top: -16px; }

        /* Banner montado: o "carregando" que fica por baixo dele some e para de animar. O brilho anima a
           posição do fundo (repinta a área inteira a cada quadro) e travava a rolagem mesmo escondido. */
        .hero-ponta:has(.swiper-initialized) .hero-fallback__skeleton {
          animation: none;
          visibility: hidden;
        }
        .hero-ponta:has(.swiper-initialized) .hero-fallback__spinner { animation: none; }

        .hero-fallback__skeleton {
          width: 100%;
          height: 100%;
          border-radius: 0;
          border: 0;
          background: linear-gradient(
            90deg,
            var(--color-gray-surface) 0%,
            var(--color-bg) 50%,
            var(--color-gray-surface) 100%
          );
          background-size: 200% 100%;
          animation: shimmer 1.25s var(--ease-standard) infinite;
          display: grid;
          place-items: center;
          position: relative;
          overflow: hidden;
        }

        .hero-fallback__loader {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: var(--radius-all);
          background: color-mix(in srgb, var(--color-bg) 84%, transparent);
          border: 1px solid var(--color-border);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .hero-fallback__spinner {
          width: 14px;
          height: 14px;
          border-radius: 999px;
          border: 2px solid var(--color-border);
          border-top-color: var(--color-muted);
          animation: heroSpin 0.9s linear infinite;
        }

        .hero-fallback__text {
          font-family: var(--font-body);
          font-size: 14px;
          letter-spacing: -0.2px;
          color: var(--color-muted);
        }

        @keyframes heroSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      {/* Static hero image in SSR HTML for instant LCP, replaced by Swiper after hydration */}
      <div className="hero-fallback hero-ponta" style={{ position: "relative" }}>
        <HeroFallback />
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <HeroSection />
        </div>
      </div>
      {ordem.map((secao, i) => secao === "loja" ? (
        // o cartão da loja não tem espaço próprio: longe dos vizinhos de sempre, ele encostaria na parte ao lado
        <div key={secao} style={{ marginTop: ordem[i - 1] === "servicos" ? 0 : 32, marginBottom: ordem[i + 1] === "parceiros" ? 0 : 32 }}>{SECOES[secao]}</div>
      ) : <Fragment key={secao}>{SECOES[secao]}</Fragment>)}
    </Container>
  );
}
