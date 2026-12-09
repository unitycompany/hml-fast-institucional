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
import { SpeakerSlashIcon, WrenchIcon, ShieldCheckIcon, ThermometerIcon } from "@phosphor-icons/react/dist/ssr";

export default function ForrosAcusticosPage() {
  return (
    <>
      <HeroServicePage 
        title="Cielorrasos acústicos"
        description="Tecnología para ambientes silenciosos y modernos."
        image="/others/cenario-com-uso-de-forros-acusticos-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Elimina el eco de los ambientes con cielorrasos de alto nivel acústico y estético."
        description="Sistemas modulares y nubes acústicas. Tecnología que captura el ruido y se integra a la arquitectura con una terminación impecable."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /es/cielorrasos-acusticos/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "lana-de-vidrio",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-la-de-vidro-fast-sistemas-construtivos.webp",
            service: "Lana de vidrio",
            subtitle: "Cielorrasos de",
            title: "Lana de vidrio",
            description: "Máximo rendimiento termoacústico. Ideal para cines, estudios y grandes vanos.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "mineral",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp",
            service: "Cielorraso mineral",
            subtitle: "Cielorrasos de",
            title: "Mineral",
            description: "El estándar corporativo global. Modular, resistente y con alta reflexión de luz.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "drywall",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-de-drywall-fast-sistemas-construtivos.webp",
            service: "Drywall",
            subtitle: "Cielorrasos de",
            title: "Drywall",
            description: "Diseño continuo y sofisticado. La elegancia del yeso con alto poder de absorción.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
        ]}
      />
      <SistemaExplicado rota="/forros-acusticos" />
<ContextualCta kind="ceilings" slot="after-solutions" />
    <LibraryHighlight topic="ceilings" />
      <AdvantagesServicePage 
        title="Descubre las ventajas de los cielorrasos acústicos"
        image="/others/interior-casa-com-forros-acusticos-drywall-fast-sistemas-construtivos-after.webp"
        imageAfter="/others/interior-casa-com-forros-acusticos-drywall-fast-sistemas-construtivos-before.webp"
        cards={[
          {
            icon: SpeakerSlashIcon,
            title: "Eficiencia acústica",
            description: "Alta absorción: elimina ecos y ruidos, y garantiza concentración y claridad en las conversaciones."
          },
          {
            icon: ThermometerIcon,
            title: "Desempeño térmico",
            description: "Clima controlado: aislamiento que retiene la temperatura ideal y ahorra energía."
          },
          {
            icon: WrenchIcon,
            title: "Mantenimiento inteligente",
            description: "Acceso fácil: sistema modular (plenum) para reparaciones rápidas de electricidad y datos."
          },
          {
            icon: ShieldCheckIcon,
            title: "Durabilidad técnica",
            description: "Alta resistencia: material inmune a hongos y deformaciones, que mantiene la estética original."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="Mira casos reales"
        description="Proyectos de cielorrasos acústicos realizados por Fast"
        items={[
          {
            image: "/others/cenario-com-uso-de-forros-acusticos-la-de-vidro-fast-sistemas-construtivos.webp",
            type: "Cielorraso de lana de vidrio",
            href: "/es/cielorrasos-acusticos/lana-de-vidrio"
          },
          {
            image: "/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp",
            type: "Cielorraso mineral",
            href: "/es/cielorrasos-acusticos/mineral"
          },
          {
            image: "/others/cenario-com-uso-de-forros-acusticos-de-drywall-fast-sistemas-construtivos.webp",
            type: "Cielorraso de drywall",
            href: "/es/cielorrasos-acusticos/drywall"
          },
          {
            image: "/others/interior-casa-com-forros-acusticos-drywall-fast-sistemas-construtivos-after.webp",
            type: "Cielorraso mineral",
            href: "/es/cielorrasos-acusticos/mineral"
          },
          {
            image: "/others/cenario-com-uso-de-forros-acusticos-fast-sistemas-construtivos.webp",
            type: "Cielorraso mineral",  
            href: "/es/cielorrasos-acusticos/mineral"
          },
          {
            image: "/others/interior-casa-com-forros-acusticos-drywall-fast-sistemas-construtivos-before.webp",
            type: "Cielorraso mineral",
            href: "/es/cielorrasos-acusticos/mineral"
          }
        ]}
      />
    <PerguntasFrequentes rota="/forros-acusticos" />
    </>
  );
}
