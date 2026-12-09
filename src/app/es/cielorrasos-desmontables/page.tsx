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
import { LightningIcon, WrenchIcon, CurrencyDollarIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";

export default function ForrosRemoviveisPage() {
  return (
    <>
      <HeroServicePage 
        title="Cielorrasos desmontables"
        description="Ahorra tiempo y dinero con sistemas modulares de encastre rápido."
        image="/others/cenario-com-uso-de-forros-removiveis-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Resistencia y ligereza para ambientes limpios y duraderos."
        description="Facilidad para reparaciones eléctricas e hidráulicas sin suciedad. La solución modular, que no requiere pintura y acelera la entrega de la obra."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /es/cielorrasos-desmontables/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "pvc",
            imageUrl: "/others/cenario-com-uso-de-forros-removiveis-de-pvc-fast-sistemas-construtivos.webp",
            service: "Cielorraso de PVC",
            subtitle: "Cielorrasos de",
            title: "Costo beneficio y durabilidad",
            description: "Material 100% lavable, inmune a las termitas y totalmente resistente a la humedad.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "eps",
            imageUrl: "/others/cenario-com-uso-de-forros-removiveis-de-isopor-fast-sistemas-construtivos.webp",
            service: "Cielorraso de EPS (telgopor)",
            subtitle: "Cielorrasos de",
            title: "Ligereza y aislamiento térmico",
            description: "Alto poder de aislamiento que bloquea el calor y reduce el consumo de energía.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            href: "/es/cielorrasos-acusticos/lana-de-vidrio",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-la-de-vidro-fast-sistemas-construtivos.webp",
            service: "Lana de vidrio",
            subtitle: "Cielorrasos de",
            title: "Máximo rendimiento termoacústico",
            description: "Ideal para cines, estudios y grandes vanos. Absorción sonora de alto rendimiento.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            href: "/es/cielorrasos-acusticos/mineral",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp",
            service: "Cielorraso mineral",
            subtitle: "Cielorrasos de",
            title: "El estándar corporativo global",
            description: "Modular, resistente y con alta reflexión de luz. Ideal para oficinas y hospitales.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
        ]}
      />
      <SistemaExplicado rota="/forros-removiveis" />
<ContextualCta kind="ceilings" slot="after-solutions" />
    <LibraryHighlight topic="ceilings" />
      <AdvantagesServicePage 
        title="Descubre las ventajas de los cielorrasos desmontables"
        image="/others/fachada-de-forros-removiveis-fast-sistemas-construtivos-before.webp"
        imageAfter="/others/fachada-de-forros-removiveis-fast-sistemas-construtivos-after.webp"
        cards={[
          {
            icon: LightningIcon,
            title: "Instalación exprés",
            description: "Sistema modular de encastre rápido que garantiza entrega inmediata y sin suciedad."
          },
          {
            icon: WrenchIcon,
            title: "Mantenimiento simplificado",
            description: "Acceso total al plenum para reparaciones eléctricas e hidráulicas sin roturas."
          },
          {
            icon: CurrencyDollarIcon,
            title: "Ahorro inteligente",
            description: "La mejor relación costo-beneficio con materiales que no requieren pintura ni terminación."
          },
          {
            icon: ShieldCheckIcon,
            title: "Protección e higiene",
            description: "Superficies resistentes a la humedad y a las termitas, ideales para cualquier ambiente."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="Mira casos reales"
        description="Proyectos de cielorrasos desmontables realizados por Fast"
        items={[
          {
            image: "/others/cenario-com-uso-de-forros-removiveis-de-pvc-fast-sistemas-construtivos.webp",
            type: "Cielorraso de PVC",
            href: "/es/cielorrasos-desmontables/pvc"
          },
          {
            image: "/others/cenario-com-uso-de-forros-removiveis-de-isopor-fast-sistemas-construtivos.webp",
            type: "Cielorraso de EPS",
            href: "/es/cielorrasos-desmontables/eps"
          },
          {
            image: "/others/cenario-com-uso-de-forros-removiveis-fast-sistemas-construtivos.webp",
            type: "Cielorraso de PVC",
            href: "/es/cielorrasos-desmontables/pvc"
          },
          {
            image: "/others/fachada-de-forros-removiveis-fast-sistemas-construtivos-after.webp",
            type: "Cielorraso de EPS",
            href: "/es/cielorrasos-desmontables/eps"
          },
          {
            image: "/others/fachada-de-forros-removiveis-fast-sistemas-construtivos-before.webp",
            type: "Cielorraso de EPS",
            href: "/es/cielorrasos-desmontables/eps"
          }
        ]}
      />
    <PerguntasFrequentes rota="/forros-removiveis" />
    </>
  );
}
