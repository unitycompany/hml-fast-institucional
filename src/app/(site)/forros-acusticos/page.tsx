"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import Range from "../_components/Range";
import AboutServicePage from "../_sections/services/AboutServicePage";
import AdvantagesServicePage from "../_sections/services/AdvantagesServicePage";
import HeroServicePage from "../_sections/services/HeroServicePage";
import CasesServicePage from "../_sections/services/CasesServicePage";
import { SpeakerSlashIcon, WrenchIcon, ShieldCheckIcon, ThermometerIcon } from "@phosphor-icons/react/dist/ssr";

export default function ForrosAcusticosPage() {
  return (
    <>
      <HeroServicePage 
        title="Forros Acústicos"
        description="Tecnologia para ambientes silenciosos e modernos."
        image="/others/cenario-com-uso-de-forros-acusticos-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Elimine o eco dos ambientes com forros de alto padrão acústico e estético."
        description="Sistemas modulares e nuvens acústicas. Tecnologia que captura o ruído e se integra à arquitetura com acabamento impecável."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /forros-acusticos/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "la-de-vidro",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-la-de-vidro-fast-sistemas-construtivos.webp",
            service: "Lã de Vidro",
            subtitle: "Forros em",
            title: "Lã de Vidro",
            description: "Máxima performance termo acústica. Ideal para cinemas, estúdios e grandes vãos.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "mineral",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp",
            service: "Forro Mineral",
            subtitle: "Forros em",
            title: "Mineral",
            description: "O padrão corporativo global. Modular, resistente e com alta reflexão de luz.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "drywall",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-de-drywall-fast-sistemas-construtivos.webp",
            service: "Drywall",
            subtitle: "Forros em",
            title: "Drywall",
            description: "Design contínuo e sofisticado. A elegância do gesso com alto poder de absorção.",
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
        title="Descubra as vantagens dos forros acústicos"
        image="/others/interior-casa-com-forros-acusticos-drywall-fast-sistemas-construtivos-after.webp"
        imageAfter="/others/interior-casa-com-forros-acusticos-drywall-fast-sistemas-construtivos-before.webp"
        cards={[
          {
            icon: SpeakerSlashIcon,
            title: "Eficiência Acústica",
            description: "Alta Absorção: Elimina ecos e ruídos, garantindo foco e clareza nas conversas."
          },
          {
            icon: ThermometerIcon,
            title: "Desempenho Térmico",
            description: "Clima Controlado: Isolamento que retém a temperatura ideal e economiza energia."
          },
          {
            icon: WrenchIcon,
            title: "Manutenção Inteligente",
            description: "Acesso Fácil: Sistema modular (plenum) para reparos rápidos em elétrica e dados."
          },
          {
            icon: ShieldCheckIcon,
            title: "Durabilidade Técnica",
            description: "Alta Resistência: Material imune a fungos e deformações, mantendo a estética original."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="Veja cases reais"
        description="Projetos de forros acústicos realizados pela Fast"
        items={[
          {
            image: "/others/cenario-com-uso-de-forros-acusticos-la-de-vidro-fast-sistemas-construtivos.webp",
            type: "Forro de Lã de Vidro",
            href: "/forros-acusticos/la-de-vidro"
          },
          {
            image: "/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp",
            type: "Forro Mineral",
            href: "/forros-acusticos/mineral"
          },
          {
            image: "/others/cenario-com-uso-de-forros-acusticos-de-drywall-fast-sistemas-construtivos.webp",
            type: "Forro de Drywall",
            href: "/forros-acusticos/drywall"
          },
          {
            image: "/others/interior-casa-com-forros-acusticos-drywall-fast-sistemas-construtivos-after.webp",
            type: "Forro Mineral",
            href: "/forros-acusticos/mineral"
          },
          {
            image: "/others/cenario-com-uso-de-forros-acusticos-fast-sistemas-construtivos.webp",
            type: "Forro Mineral",  
            href: "/forros-acusticos/mineral"
          },
          {
            image: "/others/interior-casa-com-forros-acusticos-drywall-fast-sistemas-construtivos-before.webp",
            type: "Forro Mineral",
            href: "/forros-acusticos/mineral"
          }
        ]}
      />
    <PerguntasFrequentes rota="/forros-acusticos" />
    </>
  );
}
