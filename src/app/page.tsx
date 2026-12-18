"use client";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import dynamic from "next/dynamic";
import styled from "@emotion/styled";
import LazySection from "@/components/ui/LazySection";
import { LazyPartnershipsSection } from "@/components/ui/LazySections";
import { useIdioma } from "@/i18n/useIdioma";
import { HOME_ES } from "./es-home";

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
        borderRadius: "20px",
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
    /* 72px do cabeçalho fixo + 16px de respiro acima do banner */
    margin-top: 88px;

    @media (max-width: 768px) {
        margin-top: 16px!important;
    }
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

export default function Home() {
  const { t } = useIdioma(HOME_ES);
  return (
    <Container>
      {/* o banner principal é imagem (arte com texto): o H1 da home fica só para leitores de tela e buscadores */}
      <h1 className="sr-only">{t("Fast Sistemas Construtivos: construção a seco com Steel Frame, Drywall e Acústica")}</h1>
      <style>{`
        .hero-fallback { aspect-ratio: 2000 / 667; height: auto; }
        @media (max-width: 768px) { .hero-fallback { aspect-ratio: 1000 / 667; } }

        .hero-fallback__skeleton {
          width: 100%;
          height: 100%;
          border-radius: 20px;
          border: 1px solid var(--color-border);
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
      <div className="hero-fallback" style={{ position: "relative", width: "100%" }}>
        <HeroFallback />
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
          <HeroSection />
        </div>
      </div>
      <Range />

      {/* Seções abaixo do fold: só montam ao se aproximarem do viewport.
          Ordem conta uma história: quem é a Fast → o que faz → com quais marcas → onde comprar →
          o grupo por trás → por onde começar → quem confia → chamada final → conteúdo. */}

      {/* 1. Quem é a Fast (história e números) */}
      <LazySection minHeight="500px">
        <AboutSection />
      </LazySection>

      {/* 2. O que a Fast faz (Drywall, Steel Frame, Acústica, Forros) */}
      <LazySection minHeight="500px">
        <ServicesSection />
      </LazySection>

      {/* 3. Com quais marcas */}
      <LazySection minHeight="300px">
        <LazyPartnershipsSection />
      </LazySection>

      {/* 4. Onde comprar (slot mantido para não quebrar os relatórios do GTM) */}
      <ContextualCta kind="shop" slot="after-routes" />

      {/* 5. O grupo por trás */}
      <LazySection minHeight="600px">
        <EcosystemSection />
      </LazySection>

      {/* 6. Por onde começar com o grupo (loja, Fast Homes, franquia) */}
      <LazySection minHeight="400px">
        <RoutesSection />
      </LazySection>

      {/* 7. Quem já confia */}
      <LazySection minHeight="200px">
        <ClientsSection />
      </LazySection>

      {/* 8. Chamada final */}
      <LazySection minHeight="400px">
        <ProductSalesCtaSection />
      </LazySection>

      {/* 9. Conteúdo */}
      <LibraryHighlight />

      <Range />
    </Container>
  );
}
