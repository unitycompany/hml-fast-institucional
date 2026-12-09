"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import Range from "@/app/(site)/_components/Range";
import AboutServicePage from "@/app/(site)/_sections/services/AboutServicePage";
import AdvantagesServicePage from "@/app/(site)/_sections/services/AdvantagesServicePage";
import HeroServicePage from "@/app/(site)/_sections/services/HeroServicePage";
import CasesServicePage from "@/app/(site)/_sections/services/CasesServicePage";
// Ícones - importe os que precisar do @phosphor-icons/react ou @phosphor-icons/react/dist/ssr
import { WallIcon, ThermometerIcon, ClockIcon, PaintBrushIcon } from "@phosphor-icons/react/dist/ssr";

export default function DrywallPage() {
  return (
    <>
      <HeroServicePage 
        title="Drywall"
        description="Versatilidad y rapidez para renovar tus espacios de forma inteligente."
        image="/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Paredes, cielorrasos y curvas con terminaciones imposibles en la construcción común."
        description="Sistema base de acero galvanizado y placas de alta tecnología. La unión de rigidez estructural y flexibilidad para moldear cualquier forma."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /es/drywall/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "perfiles",
            imageUrl: "/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp",
            service: "Perfiles",
            subtitle: "Drywall",
            title: "Perfiles metálicos",
            description: "Acero galvanizado normalizado (ABNT). Alineación, resistencia y seguridad.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "paredes",
            imageUrl: "/others/cenario-com-uso-de-parede-de-drywall-fast-sistemas-construtivos.webp",
            service: "Placas de alto rendimiento",
            subtitle: "Drywall para",
            title: "Ideal para divisorias",
            description: "Placas Standard, RU y RF. Tecnología de aislamiento acústico y superficie plana.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "complementos",
            imageUrl: "/others/cenario-com-uso-de-complementos-de-drywall-fast-sistemas-construtivos.webp",
            service: "Terminaciones y fijación",
            subtitle: "Drywall",
            title: "Sistemas complementarios",
            description: "Masillas, cintas y tornillos: el secreto para juntas invisibles y pintura perfecta.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
        ]}
      />
      <SistemaExplicado rota="/drywall" />
<ContextualCta kind="drywall" slot="after-solutions" />
    <LibraryHighlight topic="drywall" />
      <AdvantagesServicePage 
        title="Parece magia, pero es tecnología"
        image="/others/interior-casa-com-drywall-fast-sistemas-construtivos-before.webp"
        imageAfter="/others/interior-casa-com-drywall-fast-sistemas-construtivos-after.webp"
        cards={[
          {
            icon: WallIcon,
            title: "Terminación premium",
            description: "Aspecto uniforme: superficies 100% lisas, libres de grietas y ondulaciones."
          },
          {
            icon: ThermometerIcon,
            title: "Confort superior",
            description: "Aislamiento técnico: desempeño acústico y térmico muy superior a la mampostería."
          },
          {
            icon: ClockIcon,
            title: "Agilidad real",
            description: "Construcción en seco: instalación rápida, sin escombros y sin la suciedad de la obra común."
          },
          {
            icon: PaintBrushIcon,
            title: "Libertad creativa",
            description: "Diseño flexible: permite curvas, recortes e iluminación empotrada sin límites."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="Mira casos reales"
        description="Explora nuestros casos de éxito en drywall e inspírate con las soluciones innovadoras."
        items={[
          {
            image: "/others/cenario-com-uso-de-parede-de-drywall-fast-sistemas-construtivos.webp",
            type: "Paredes",
            href: "/es/drywall/paredes"
          },
          {
            image: "/others/cenario-com-uso-de-complementos-de-drywall-fast-sistemas-construtivos.webp",
            type: "Complementos",
            href: "/es/drywall/complementos"
          },
          {
            image: "/others/interior-casa-com-drywall-fast-sistemas-construtivos-after.webp",
            type: "Paredes",
            href: "/es/drywall/paredes"
          },
          {
            image: "/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp",
            type: "Perfiles",
            href: "/es/drywall/perfiles"
          },
          {
            image: "/products/cenario-parade-de-drywall-1.webp",
            type: "Complementos",
            href: "/es/drywall/complementos"
          }
        ]}
      />
    <PerguntasFrequentes rota="/drywall" />
    </>
  );
}
