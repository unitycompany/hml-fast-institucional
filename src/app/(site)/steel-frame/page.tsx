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
import { GearIcon, LightningIcon, CompassToolIcon, LeafIcon } from "@phosphor-icons/react/dist/ssr";

export default function SteelFramePage() {
  return (
    <>
      <HeroServicePage 
        title="Steel Frame"
        description="Construa o futuro agora: de forma muito mais rápida, limpa e confortável."
        image="/others/cenario-de-steel-frame-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Velocidade, Precisão e Conforto: A engenharia do Steel Frame"
        description="Esqueça os atrasos. Um sistema industrializado que garante precisão milimétrica, zero desperdício e entrega na metade do tempo da alvenaria."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /steel-frame/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "perfis",
            imageUrl: "/others/cenario-de-steel-frame-fast-sistemas-construtivos.webp",
            service: "Perfis",
            subtitle: "Steel Frame",
            title: "Perfis metálicos",
            description: "Perfis Stick e Engenheirados com aço 100% normatizado e precisão milimétrica.",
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
            description: "Tudo para a sua montagem: da ancoragem ao fechamento com máxima eficiência.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "fachadas",
            imageUrl: "/others/fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
            service: "Fachadas",
            subtitle: "Steel Frame",
            title: "Para as suas fachadas",
            description: "Tecnologia de ponta para fachadas: Beleza, resistência e zero manutenção.",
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
        title="Parece mágica, mas é tecnologia"
        image="/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-before.webp"
        imageAfter="/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-after.webp"
        cards={[
          {
            icon: GearIcon,
            title: "Máxima Eficiência",
            description: "Planejamento Inteligente: Pensado para eliminar perdas e maximizar seu projeto."
          },
          {
            icon: LightningIcon,
            title: "Velocidade Real",
            description: "Sistema industrializado: livre de atrasos e entrega na metade do tempo."
          },
          {
            icon: CompassToolIcon,
            title: "Alta precisão",
            description: "Engenharia de fábrica: precisão milimétrica para uma estrutura segura e resistente."
          },
          {
            icon: LeafIcon,
            title: "Tecnologia limpa",
            description: "Sustentabilidade Consciente: obra limpa com materiais 100% recicláveis."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="O Futuro em Construção"
        description="Obras de parceiros Fast que fazem o novo chegar mais rápido em todo o Brasil."
        items={[
          {
            image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-1.webp",
            type: "Perfis",
            href: "/steel-frame/perfis"
          },
          {
            image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-2.webp",
            type: "Perfis",
            href: "/steel-frame/perfis"
          },
          {
            image: "/others/fachada-de-steel-frame-fast-sistemas-construtivos.webp",
            type: "Fachadas",
            href: "/steel-frame/fachadas"
          },
          {
            image: "/others/fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
            type: "Fachadas",
            href: "/steel-frame/fachadas"
          },
          {
            image: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp",
            type: "Sistemas",
            href: "/steel-frame/sistemas"
          },
          {
            image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp",
            type: "Sistemas",
            href: "/steel-frame/sistemas"
          }
        ]}
      />
    <PerguntasFrequentes rota="/steel-frame" />
    </>
  );
}
