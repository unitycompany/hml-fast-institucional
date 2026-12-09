"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import Range from "../_components/Range";
import AboutServicePage from "../_sections/services/AboutServicePage";
import AdvantagesServicePage from "../_sections/services/AdvantagesServicePage";
import HeroServicePage from "../_sections/services/HeroServicePage";
import CasesServicePage from "../_sections/services/CasesServicePage";
// Ícones - importe os que precisar do @phosphor-icons/react ou @phosphor-icons/react/dist/ssr
import { WallIcon, ThermometerIcon, ClockIcon, PaintBrushIcon } from "@phosphor-icons/react/dist/ssr";

export default function DrywallPage() {
  return (
    <>
      <HeroServicePage 
        title="Drywall"
        description="Versatilidade e rapidez para renovar seus espaços de forma inteligente."
        image="/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Paredes, forros e curvas com acabamentos impossíveis na construção comum."
        description="Sistema base em aço galvanizado e placas de alta tecnologia. A união de rigidez estrutural e flexibilidade para moldar qualquer forma."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /drywall/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "perfis",
            imageUrl: "/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp",
            service: "Perfis",
            subtitle: "Drywall",
            title: "Perfis metálicos",
            description: "Aço galvanizado normatizado (ABNT). Alinhamento, resistência e segurança.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "paredes",
            imageUrl: "/others/cenario-com-uso-de-parede-de-drywall-fast-sistemas-construtivos.webp",
            service: "Placas de Alta Performance",
            subtitle: "Drywall para",
            title: "Ideal para divisórias",
            description: "Chapas Standard, RU e RF. Tecnologia de isolamento acústico e superfície plana.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "complementos",
            imageUrl: "/others/cenario-com-uso-de-complementos-de-drywall-fast-sistemas-construtivos.webp",
            service: "Acabamentos e Fixação",
            subtitle: "Drywall",
            title: "Sistemas complementares",
            description: "Massas, fitas e parafusos: o segredo para juntas invisíveis e pintura perfeita.",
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
        title="Parece mágica, mas é tecnologia"
        image="/others/interior-casa-com-drywall-fast-sistemas-construtivos-before.webp"
        imageAfter="/others/interior-casa-com-drywall-fast-sistemas-construtivos-after.webp"
        cards={[
          {
            icon: WallIcon,
            title: "Acabamento Premium",
            description: "Visual Uniforme: Superfícies 100% lisas, livres de trincas e ondulações."
          },
          {
            icon: ThermometerIcon,
            title: "Conforto Superior",
            description: "Isolamento Técnico: desempenho acústico e térmico muito acima da alvenaria."
          },
          {
            icon: ClockIcon,
            title: "Agilidade Real",
            description: "Construção Seca: instalação rápida, sem entulho e sem a sujeira da obra comum."
          },
          {
            icon: PaintBrushIcon,
            title: "Liberdade Criativa",
            description: "Design Flexível: permite curvas, recortes e iluminação embutida sem limites."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="Veja cases reais"
        description="Explore nossos cases de sucesso em drywall e inspire-se com as soluções inovadoras."
        items={[
          {
            image: "/others/cenario-com-uso-de-parede-de-drywall-fast-sistemas-construtivos.webp",
            type: "Paredes",
            href: "/drywall/paredes"
          },
          {
            image: "/others/cenario-com-uso-de-complementos-de-drywall-fast-sistemas-construtivos.webp",
            type: "Complementos",
            href: "/drywall/complementos"
          },
          {
            image: "/others/interior-casa-com-drywall-fast-sistemas-construtivos-after.webp",
            type: "Paredes",
            href: "/drywall/paredes"
          },
          {
            image: "/others/cenario-com-uso-de-drywall-fast-sistemas-construtivos.webp",
            type: "Perfis",
            href: "/drywall/perfis"
          },
          {
            image: "/products/cenario-parade-de-drywall-1.webp",
            type: "Complementos",
            href: "/drywall/complementos"
          }
        ]}
      />
    <PerguntasFrequentes rota="/drywall" />
    </>
  );
}
