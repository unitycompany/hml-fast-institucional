"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { Suspense, useCallback, useState, useEffect, useRef, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { SkipLink, ScreenReaderAnnounce } from "@/components/accessibility/Accessibility";
import { AccessibilityProvider } from "@/components/accessibility/AccessibilityContext";
import UtmPersist from "@/components/utm/UtmPersist";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import PageTransition, { triggerPageTransition } from "@/components/layout/PageTransition";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HTML_LANG } from "@/i18n/idioma";
import { useIdioma } from "@/i18n/useIdioma";
import { jsonLdBreadcrumbList } from "@/app/seo";
import { migalhasDaRota } from "@/app/_seo/breadcrumbs";

// Registra o plugin GSAP
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Função global de cleanup do GSAP - pode ser chamada de qualquer lugar
function cleanupGSAP() {
  try {
    // Primeiro mata todos os ScrollTriggers (isso também remove os pins)
    ScrollTrigger.getAll().forEach(trigger => {
      trigger.kill();
    });
    
    // Mata todas as animações
    gsap.killTweensOf("*");
    
    // Limpa media queries
    ScrollTrigger.clearMatchMedia();
  } catch (e) {
    // Ignora erros silenciosamente
  }
}

// Lazy load popups - não são necessários no carregamento inicial
const ContactConversionFormPopup = dynamic(
  () => import("@/components/forms/ContactConversionFormPopup"),
  { ssr: false }
);
const ProductConversionFormPopup = dynamic(
  () => import("@/components/forms/ProductConversionFormPopup"),
  { ssr: false }
);
const CookieConsentPopup = dynamic(
  () => import("@/components/cookies/CookieConsentPopup"),
  { ssr: false }
);
const ExitIntentPopup = dynamic(
  () => import("@/components/forms/ExitIntentPopup"),
  { ssr: false }
);
const Lightbox = dynamic(
  () => import("@/components/ui/Lightbox"),
  { ssr: false }
);
const AnalyticsTracker = dynamic(
  () => import("@/components/analytics/AnalyticsTracker"),
  { ssr: false }
);


export default function AppShell({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // menu continua na tela por um instante depois de fechar, para a animação de saída
  const [menuNaTela, setMenuNaTela] = useState(false);
  useEffect(() => {
    if (isSidebarOpen) {
      setMenuNaTela(true);
      return;
    }
    const id = setTimeout(() => setMenuNaTela(false), 220);
    return () => clearTimeout(id);
  }, [isSidebarOpen]);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const { idioma, t } = useIdioma();

  // Navegação entre idiomas sem recarregar: o lang do <html> acompanha a página
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[idioma];
  }, [idioma]);

  // useLayoutEffect para cleanup SÍNCRONO antes do DOM mudar
  // Isso é crucial para evitar o erro "removeChild"
  useLayoutEffect(() => {
    // Cleanup quando a rota muda
    if (prevPathname.current !== pathname) {
      cleanupGSAP();
      if (!window.location.hash) window.scrollTo(0, 0);
      prevPathname.current = pathname;
    }
  }, [pathname]);

  // Intercepta cliques em links para fazer cleanup antes da navegação
  useEffect(() => {
    // "/blog/" e "/blog" são a mesma página: sem isso, clicar no link da página
    // atual ligava o loader e, como a rota não mudava, ele nunca desligava.
    const semBarra = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);
    const handleClick = (e: MouseEvent) => {
      // Ctrl/Cmd/Shift-clique e botão do meio abrem outra aba: a página atual
      // não navega, então não pode ligar o loader.
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement;
      const link = target.closest('a');

      // Se é um link interno (não externo, não âncora, não download)
      if (link && link.href && !link.target && !link.download) {
        const url = new URL(link.href);
        if (url.origin === window.location.origin && semBarra(url.pathname) !== semBarra(pathname)) {
          // Cleanup ANTES da navegação começar
          cleanupGSAP();
          triggerPageTransition();
        }
      }
    };

    document.addEventListener('click', handleClick, { capture: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, [pathname]);

  // Cleanup na desmontagem do componente
  useEffect(() => {
    return () => {
      cleanupGSAP();
    };
  }, []);

  // Detecta modo preview (iframe de busca) e desabilita todas as animações
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.has("preview")) {
      document.documentElement.setAttribute("data-preview-mode", "");
      // Mata GSAP imediatamente
      cleanupGSAP();
    }
  }, []);

  const handleMenuClick = useCallback(() => {
    setIsSidebarOpen((prev) => !prev);
  }, []);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  // Fecha ao clicar fora
  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Ignora cliques dentro do modal de acessibilidade (portal fora da sidebar)
      const a11yModal = document.querySelector("[data-a11y-modal-overlay]");
      if (a11yModal && a11yModal.contains(target)) return;
      
      // Verifica se clicou fora da sidebar e do header
      const clickedOutsideSidebar = sidebarRef.current && !sidebarRef.current.contains(target);
      const clickedOutsideHeader = headerRef.current && !headerRef.current.contains(target);
      
      if (clickedOutsideSidebar && clickedOutsideHeader) {
        closeSidebar();
      }
    };

    // Pequeno delay para evitar que o click que abriu a sidebar a feche imediatamente
    const timeoutId = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSidebarOpen, closeSidebar]);

  // Fecha ao pressionar ESC
  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isSidebarOpen, closeSidebar]);

  // Abre sidebar + foca na busca ao pressionar Ctrl+K / Cmd+K
  useEffect(() => {
    const handleCtrlK = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        // Se a sidebar já está aberta, o listener interno do SearchBar foca o input.
        // Se está fechada, abrimos – o auto-focus do SearchBar cuida do resto.
        if (!isSidebarOpen) {
          setIsSidebarOpen(true);
        }
      }
    };

    document.addEventListener("keydown", handleCtrlK);
    return () => document.removeEventListener("keydown", handleCtrlK);
  }, [isSidebarOpen]);

  // Trava scroll do body quando sidebar está aberta
  useEffect(() => {
    if (isSidebarOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  /* ── Admin route bypass — sem chrome do site ────────── */
  const isAdminRoute = pathname.startsWith("/admin");
  if (isAdminRoute) return <>{children}</>;

  /* ── /obrigado bypass — página de confirmação sem header/footer ── */
  const isObrigadoRoute = pathname === "/obrigado" || pathname === "/es/gracias";
  if (isObrigadoRoute) {
    return (
      <AccessibilityProvider>
        <Suspense fallback={null}>
          <UtmPersist />
        </Suspense>
        <AnalyticsTracker />
        <main id="main-content" className="app-main" tabIndex={-1} key={pathname}>
          {children}
        </main>
      </AccessibilityProvider>
    );
  }

  const migalhas = migalhasDaRota(pathname);

  return (
    <AccessibilityProvider>
    <div className="app-shell" data-sidebar-open={isSidebarOpen ? "true" : undefined}>
      {migalhas ? (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbList({ crumbs: migalhas })) }}
        />
      ) : null}
      {/* UtmPersist lê useSearchParams: sem um Suspense só dele, o export estático desiste de gerar o
          HTML até o Suspense do layout raiz, e todas as páginas saem vazias (sem texto e sem H1) */}
      <Suspense fallback={null}>
        <UtmPersist />
      </Suspense>
      <AnalyticsTracker />
      <SkipLink href="#main-content" />
      <ScreenReaderAnnounce 
        message={isSidebarOpen ? t("Menu de navegação aberto") : ""}
        politeness="polite" 
      />
      <SmoothScroll paused={isSidebarOpen} />
      <div className="container" ref={headerRef}>
        <Header onMenuClick={handleMenuClick} isSidebarOpen={isSidebarOpen} />
      </div>

      {isSidebarOpen || menuNaTela ? (
        <>
          {/* Overlay branco que cobre o conteúdo atrás da sidebar */}
          <div
            className="menu-lateral-fundo"
            data-estado={isSidebarOpen ? "aberto" : "fechando"}
            onClick={closeSidebar}
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 998,
              backgroundColor: "#FFFFFF",
            }}
          />
          <nav 
            className="container menu-lateral" 
            data-estado={isSidebarOpen ? "aberto" : "fechando"}
            ref={sidebarRef}
            aria-label={t("Menu principal")}
          >
            <Sidebar onNavigate={closeSidebar} />
          </nav>
        </>
      ) : null}

      <main id="main-content" className="app-main" tabIndex={-1} key={pathname}>
        <div className="container">{children}</div>
      </main>

      <div className="container">
        <Footer />
      </div>

      <ContactConversionFormPopup />
      <ProductConversionFormPopup />
      <CookieConsentPopup />
      <ExitIntentPopup />
      <Lightbox />
      <WhatsAppButton />
      <PageTransition />
    </div>
    </AccessibilityProvider>
  );
}
