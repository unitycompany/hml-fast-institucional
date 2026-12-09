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
// Ícones - importe os que precisar do @phosphor-icons/react ou @phosphor-icons/react/dist/ssr
import { LightningIcon, WrenchIcon, CurrencyDollarIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";

export default function ForrosRemoviveisPage() {
  return (
    <>
      <HeroServicePage 
        title="Forros Removíveis"
        description="Economize tempo e dinheiro com sistemas modulares de encaixe rápido."
        image="/others/cenario-com-uso-de-forros-removiveis-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Resistência e leveza para ambientes limpos e duráveis."
        description="Facilidade para reparos elétricos e hidráulicos sem sujeira. A solução modular, que dispensa pintura e acelera a entrega da obra."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /forros-removiveis/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "pvc",
            imageUrl: "/others/cenario-com-uso-de-forros-removiveis-de-pvc-fast-sistemas-construtivos.webp",
            service: "Forro de PVC",
            subtitle: "Forros em",
            title: "Custo benefício e durabilidade",
            description: "Material 100% lavável, imune a cupins e totalmente resistente à umidade.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "isopor",
            imageUrl: "/others/cenario-com-uso-de-forros-removiveis-de-isopor-fast-sistemas-construtivos.webp",
            service: "Forro de Isopor (EPS)",
            subtitle: "Forros em",
            title: "Leveza e isolamento térmico",
            description: "Alto poder de isolamento que bloqueia o calor e reduz o consumo de energia.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            href: "/forros-acusticos/la-de-vidro",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-la-de-vidro-fast-sistemas-construtivos.webp",
            service: "Lã de Vidro",
            subtitle: "Forros em",
            title: "Máxima performance termo acústica",
            description: "Ideal para cinemas, estúdios e grandes vãos. Absorção sonora de alta performance.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            href: "/forros-acusticos/mineral",
            imageUrl: "/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp",
            service: "Forro Mineral",
            subtitle: "Forros em",
            title: "O padrão corporativo global",
            description: "Modular, resistente e com alta reflexão de luz. Ideal para escritórios e hospitais.",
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
        title="Descubra as vantagens dos forros removíveis"
        image="/others/fachada-de-forros-removiveis-fast-sistemas-construtivos-before.webp"
        imageAfter="/others/fachada-de-forros-removiveis-fast-sistemas-construtivos-after.webp"
        cards={[
          {
            icon: LightningIcon,
            title: "Instalação Expressa",
            description: "Sistema modular de encaixe rápido que garante entrega imediata e sem sujeira."
          },
          {
            icon: WrenchIcon,
            title: "Manutenção Simplificada",
            description: "Acesso total ao entreforro para reparos elétricos e hidráulicos sem quebras."
          },
          {
            icon: CurrencyDollarIcon,
            title: "Economia Inteligente",
            description: "O melhor custo-benefício com materiais que dispensam pintura e acabamento."
          },
          {
            icon: ShieldCheckIcon,
            title: "Proteção e Higiene",
            description: "Superfícies resistentes à umidade e cupins, ideais para qualquer ambiente."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="Veja cases reais"
        description="Projetos de forros removíveis realizados pela Fast"
        items={[
          {
            image: "/others/cenario-com-uso-de-forros-removiveis-de-pvc-fast-sistemas-construtivos.webp",
            type: "Forro de PVC",
            href: "/forros-removiveis/pvc"
          },
          {
            image: "/others/cenario-com-uso-de-forros-removiveis-de-isopor-fast-sistemas-construtivos.webp",
            type: "Forro de Isopor",
            href: "/forros-removiveis/isopor"
          },
          {
            image: "/others/cenario-com-uso-de-forros-removiveis-fast-sistemas-construtivos.webp",
            type: "Forro de PVC",
            href: "/forros-removiveis/pvc"
          },
          {
            image: "/others/fachada-de-forros-removiveis-fast-sistemas-construtivos-after.webp",
            type: "Forro de Isopor",
            href: "/forros-removiveis/isopor"
          },
          {
            image: "/others/fachada-de-forros-removiveis-fast-sistemas-construtivos-before.webp",
            type: "Forro de Isopor",
            href: "/forros-removiveis/isopor"
          }
        ]}
      />
    <PerguntasFrequentes rota="/forros-removiveis" />
    </>
  );
}
