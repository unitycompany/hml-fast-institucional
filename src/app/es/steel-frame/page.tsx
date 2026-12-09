"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import Range from "@/app/(site)/_components/Range";
import AboutServicePage from "@/app/(site)/_sections/services/AboutServicePage";
import AdvantagesServicePage from "@/app/(site)/_sections/services/AdvantagesServicePage";
import HeroServicePage from "@/app/(site)/_sections/services/HeroServicePage";
import CasesServicePage from "@/app/(site)/_sections/services/CasesServicePage";
// Ícones - importe os que precisar do @phosphor-icons/react ou @phosphor-icons/react/dist/ssr
import { GearIcon, LightningIcon, CompassToolIcon, LeafIcon } from "@phosphor-icons/react/dist/ssr";

export default function SteelFramePage() {
  return (
    <>
      <HeroServicePage 
        title="Steel Frame"
        description="Construye el futuro ahora: de forma mucho más rápida, limpia y cómoda."
        image="/others/cenario-de-steel-frame-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Velocidad, precisión y confort: la ingeniería del Steel Frame"
        description="Olvídate de las demoras. Un sistema industrializado que garantiza precisión milimétrica, cero desperdicio y entrega en la mitad del tiempo de la mampostería."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /es/steel-frame/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "perfiles",
            imageUrl: "/others/cenario-de-steel-frame-fast-sistemas-construtivos.webp",
            service: "Perfiles",
            subtitle: "Steel Frame",
            title: "Perfiles metálicos",
            description: "Perfiles Stick e Ingenierizados con acero 100% normalizado y precisión milimétrica.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "sistemas",
            imageUrl: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp",
            service: "Sistemas",
            subtitle: "Steel Frame",
            title: "Sistema completo",
            description: "Todo para tu montaje: del anclaje al cierre con máxima eficiencia.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "fachadas",
            imageUrl: "/others/fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
            service: "Fachadas",
            subtitle: "Steel Frame",
            title: "Para tus fachadas",
            description: "Tecnología de punta para fachadas: belleza, resistencia y cero mantenimiento.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          }
        ]}
      />
      <SistemaExplicado rota="/steel-frame" />
<ContextualCta kind="steel" slot="after-solutions" />
    <LibraryHighlight topic="steel" />
      <AdvantagesServicePage 
        title="Parece magia, pero es tecnología"
        image="/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-before.webp"
        imageAfter="/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-after.webp"
        cards={[
          {
            icon: GearIcon,
            title: "Máxima eficiencia",
            description: "Planificación inteligente: pensada para eliminar pérdidas y maximizar tu proyecto."
          },
          {
            icon: LightningIcon,
            title: "Velocidad real",
            description: "Sistema industrializado: libre de demoras y con entrega en la mitad del tiempo."
          },
          {
            icon: CompassToolIcon,
            title: "Alta precisión",
            description: "Ingeniería de fábrica: precisión milimétrica para una estructura segura y resistente."
          },
          {
            icon: LeafIcon,
            title: "Tecnología limpia",
            description: "Sostenibilidad consciente: obra limpia con materiales 100% reciclables."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="El futuro en construcción"
        description="Obras de socios Fast que hacen que lo nuevo llegue más rápido en todo Brasil."
        items={[
          {
            image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-1.webp",
            type: "Perfiles",
            href: "/es/steel-frame/perfiles"
          },
          {
            image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-2.webp",
            type: "Perfiles",
            href: "/es/steel-frame/perfiles"
          },
          {
            image: "/others/fachada-de-steel-frame-fast-sistemas-construtivos.webp",
            type: "Fachadas",
            href: "/es/steel-frame/fachadas"
          },
          {
            image: "/others/fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
            type: "Fachadas",
            href: "/es/steel-frame/fachadas"
          },
          {
            image: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp",
            type: "Sistemas",
            href: "/es/steel-frame/sistemas"
          },
          {
            image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp",
            type: "Sistemas",
            href: "/es/steel-frame/sistemas"
          }
        ]}
      />
    <PerguntasFrequentes rota="/steel-frame" />
    </>
  );
}
