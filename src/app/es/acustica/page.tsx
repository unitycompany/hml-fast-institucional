"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon } from "@phosphor-icons/react/dist/ssr";
import Range from "@/app/(site)/_components/Range";
import AboutServicePage from "@/app/(site)/_sections/services/AboutServicePage";
import AdvantagesServicePage from "@/app/(site)/_sections/services/AdvantagesServicePage";
import HeroServicePage from "@/app/(site)/_sections/services/HeroServicePage";
import { GearIcon, ShieldCheckIcon, ThermometerIcon } from "@phosphor-icons/react/dist/ssr";
import CasesServicePage from "@/app/(site)/_sections/services/CasesServicePage";

export default function AcusticaPage() {
  return (
    <>
      <HeroServicePage 
        title="Acústica"
        description="Bienestar sonoro: tecnología que bloquea el ruido y valoriza tu espacio."
        image="/others/tratamento-acustico-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Confort térmico y acústico para transformar la calidad de cada ambiente."
        description="Impide el paso de los ruidos y controla la temperatura. Tecnología de fibras minerales y sintéticas esenciales para un aislamiento real."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /es/acustica/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "tratamiento-acustico",
            imageUrl: "/others/tratamento-acustico-fast-sistemas-construtivos.webp",
            service: "Tratamiento acústico",
            subtitle: "Servicio de",
            title: "Resultado completo",
            description: "Resultado completo: la inteligencia acústica aplicada al máximo confort sonoro.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "lana-de-vidrio",
            imageUrl: "/others/parede-de-la-de-vidro-fast-sistemas-construtivos-2.webp",
            service: "Lana de vidrio",
            subtitle: "Acústica con",
            title: "Rendimiento",
            description: "Rendimiento superior: la solución más eficiente y versátil en aislamiento.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "lana-de-roca",
            imageUrl: "/others/parede-de-la-de-rocha-fast-sistemas-construtivos-3.webp",
            service: "Lana de roca",
            subtitle: "Acústica con",
            title: "Calidad",
            description: "Protección total: la fuerza de la roca contra incendios y ruidos.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "lana-de-pet",
            imageUrl: "/others/parede-de-la-de-pet-fast-sistemas-construtivos-2.webp",
            service: "Lana de PET",
            subtitle: "Acústica con",
            title: "Sostenibilidad",
            description: "Tecnología sostenible: confort con material 100% reciclable y atóxico.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
        ]}
      />
      <SistemaExplicado rota="/acustica" />
<ContextualCta kind="acoustic" slot="after-solutions" />
    <LibraryHighlight topic="acoustic" />
      <AdvantagesServicePage 
        title="Entiende de forma simple cómo la acústica va a cambiar tu forma de vivir"
        image="/others/cenario-com-uso-de-acustica-fast-sistemas-construtivos-2-after.webp"
        imageAfter="/others/cenario-com-uso-de-acustica-fast-sistemas-construtivos-2.webp"
        cards={[
          {
            icon: SpeakerSimpleSlashIcon,
            title: "Privacidad acústica",
            description: "Bloqueo de ruidos entre ambientes para garantizar confidencialidad y concentración."
          },
          {
            icon: ThermometerIcon,
            title: "Eficiencia térmica",
            description: "Estabilidad de temperatura que reduce los gastos de energía."
          },
          {
            icon: ShieldCheckIcon,
            title: "Bioseguridad",
            description: "Materiales incombustibles, hipoalergénicos y antimoho."
          },
          {
            icon: GearIcon,
            title: "Durabilidad técnica",
            description: "Aislantes que no ceden y mantienen el rendimiento original por años."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="Mira casos reales"
        description="Materiales solicitados por gigantes de Brasil, que ofrecen calidad y rendimiento"
        items={[
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-1.webp",
            type: "Tratamiento acústico",
            href: "/es/acustica/tratamiento-acustico"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-2.webp",
            type: "Tratamiento acústico",
            href: "/es/acustica/tratamiento-acustico"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-3.webp",
            type: "Lana de vidrio",
            href: "/es/acustica/lana-de-vidrio"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-4.webp",
            type: "Lana de roca",
            href: "/es/acustica/lana-de-roca"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-5.webp",
            type: "Lana de PET",
            href: "/es/acustica/lana-de-pet"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-6.webp",
            type: "Lana de PET",
            href: "/es/acustica/lana-de-pet"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-7.webp",
            type: "Lana de PET",
            href: "/es/acustica/lana-de-pet"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-8.webp",
            type: "Lana de PET",
            href: "/es/acustica/lana-de-pet"
          }
        ]}
      />
    <PerguntasFrequentes rota="/acustica" />
    </>
  );
}
