"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon } from "@phosphor-icons/react/dist/ssr";
import Range from "../_components/Range";
import AboutServicePage from "../_sections/services/AboutServicePage";
import AdvantagesServicePage from "../_sections/services/AdvantagesServicePage";
import HeroServicePage from "../_sections/services/HeroServicePage";
import { GearIcon, ShieldCheckIcon, ThermometerIcon } from "@phosphor-icons/react/dist/ssr";
import CasesServicePage from "../_sections/services/CasesServicePage";

export default function AcusticaPage() {
  return (
    <>
      <HeroServicePage 
        title="Acústica"
        description="Bem-estar sonoro: tecnologia que bloqueia o ruído e valoriza seu espaço."
        image="/others/tratamento-acustico-fast-sistemas-construtivos.webp"
      />
      <AboutServicePage 
        title="Conforto térmico e acústico para transformar a qualidade de cada ambiente."
        description="Impeça a passagem de ruídos e controle a temperatura. Tecnologia de fibras minerais e sintéticas essenciais para o isolamento real."
        /* Modelo (copie e ajuste):
           - id vira a rota automaticamente: /acustica/<id>
           - borderRadiusDesktop/borderRadiusMobile aceitam qualquer valor válido de CSS
        */
        cards={[
          {
            id: "tratamento-acustico",
            imageUrl: "/others/tratamento-acustico-fast-sistemas-construtivos.webp",
            service: "Tratamento acústico",
            subtitle: "Serviço de",
            title: "Resultado completo",
            description: "Resultado Completo: a inteligência acústica aplicada para o máximo conforto sonoro.",
            align: "center",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "la-de-vidro",
            imageUrl: "/others/parede-de-la-de-vidro-fast-sistemas-construtivos-2.webp",
            service: "Lã de vidro",
            subtitle: "Acústica com",
            title: "Perfomance",
            description: "Performance Superior: a solução mais eficiente e versátil em isolamento.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "la-de-rocha",
            imageUrl: "/others/parede-de-la-de-rocha-fast-sistemas-construtivos-3.webp",
            service: "Lã de rocha",
            subtitle: "Acústica com",
            title: "Qualidade",
            description: "Proteção Total: a força da rocha contra incêndios e ruídos.",
            align: "left",
            borderRadiusDesktop: "24px",
            borderRadiusMobile: "18px",
          },
          {
            id: "la-de-pet",
            imageUrl: "/others/parede-de-la-de-pet-fast-sistemas-construtivos-2.webp",
            service: "Lã de pet",
            subtitle: "Acústica com",
            title: "Sustentabilidade",
            description: "Tecnologia Sustentável: conforto com material 100% reciclável e atóxico.",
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
        title="Entenda de forma simples como a acústica vai mudar seu jeito de viver"
        image="/others/cenario-com-uso-de-acustica-fast-sistemas-construtivos-2-after.webp"
        imageAfter="/others/cenario-com-uso-de-acustica-fast-sistemas-construtivos-2.webp"
        cards={[
          {
            icon: SpeakerSimpleSlashIcon,
            title: "Privacidade Acústica",
            description: "Bloqueio de ruídos entre ambientes para garantir sigilo e foco."
          },
          {
            icon: ThermometerIcon,
            title: "Eficiência Térmica",
            description: "Estabilidade de temperatura que reduz gastos com energia."
          },
          {
            icon: ShieldCheckIcon,
            title: "Biossegurança",
            description: "Materiais incombustíveis, hipoalergênicos e antimofo."
          },
          {
            icon: GearIcon,
            title: "Durabilidade Técnica",
            description: "Isolantes que não cedem e mantêm a performance original por anos."
          }
        ]}
      />
      <Range />
<ContextualCta kind="contact" slot="before-cases" />
      <CasesServicePage 
        title="Veja cases reais"
        description="Materiais requisitados por gigantes do brasil, oferecendo qualidade e perfomace"
        items={[
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-1.webp",
            type: "Tratamento de acústica",
            href: "/acustica/tratamento-acustico"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-2.webp",
            type: "Tratamento de acústica",
            href: "/acustica/tratamento-acustico"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-3.webp",
            type: "Lã de vidro",
            href: "/acustica/la-de-vidro"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-4.webp",
            type: "Lã de rocha",
            href: "/acustica/la-de-rocha"
          },
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-5.webp",
            type: "Lã de PET",
            href: "/acustica/la-de-pet"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-6.webp",
            type: "Lã de PET",
            href: "/acustica/la-de-pet"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-7.webp",
            type: "Lã de PET",
            href: "/acustica/la-de-pet"
          }
          ,
          {
            image: "/others/foto-case-ruffino-acabamentos-parceiro-fast-sistemas-8.webp",
            type: "Lã de PET",
            href: "/acustica/la-de-pet"
          }
        ]}
      />
    <PerguntasFrequentes rota="/acustica" />
    </>
  );
}
