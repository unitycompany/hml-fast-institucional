"use client";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon, WaveformIcon, PaintBrushIcon, ChartLineUpIcon } from "@phosphor-icons/react/dist/ssr";
import Range from "../../_components/Range";
import HeroDetailsSection from "../../_sections/details/HeroDetailsSection";
import {
  LazyProductDetailsSection,
  LazyBenefitsDetailsSection,
  LazyPartnershipsSection,
  LazyAboutSection,
  LazyCasesServicePage,
} from "@/components/ui/LazySections";
import LazySection from "@/components/ui/LazySection";

export default function TratamentoAcusticoPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/ecophone-icon.webp'
      companyTitle='Ecophon: Parceira Oficial Fast.'
      companyDescription='Oferecemos soluções completas em tratamento acústico para diversos tipos de ambientes.'
      colorCompany='#ffca00'
      titleBefore='Conforto Acústico:'
      titleImage='/textures/la-de-vidro.webp'
      titleAfter='Tecnologia que Transforma a Experiência do Ambiente'
      description="Elimine o eco e as distrações com soluções técnicas de isolamento que garantem ambientes imersivos, silenciosos e prontos para o máximo conforto."
      productImage="/others/tratamento-acustico-fast-sistemas-construtivos.webp"
      graficTitle="Conforto Sonoro"
      graficDescription="Performance"
      graficPercentage={100}
      advantages={[
        {
          number: 80,
          title: 'Mais Inteligibilidade',
          description: 'Controle total do eco, transformando espaços barulhentos em refúgios de silêncio e foco absoluto.'
        },
        {
          number: 99,
          title: 'Precisão Industrial',
          description: 'Melhora drástica na clareza da voz e na qualidade da audição através da absorção total da energia sonora indesejada.'
        }
      ]}
    />
    <SistemaExplicado rota="/acustica/tratamento-acustico" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Tratamento Acústico"
      imageProductFixed="/products/forro-nexacustic.webp"
      badgeProductFixed="Solução completa"
      titleProductFixed="Painéis Acústicos"
      descriptionProductFixed="Painéis absorvedores e difusores para controle acústico de ambientes."
      colorCompany="#ffca00"
      carouselItems={[
        {
          id: 1,
          productId: 'la-de-vidro-tratamento',
          imageProduct: '/products/la-de-vidro.webp',
          nameProduct: 'Lã de Vidro',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m',
          textBadge: 'Absorção',
          descriptionProduct: 'Material absorvente para preenchimento de painéis e paredes.'
        },
        {
          id: 2,
          productId: 'la-de-pet-tratamento',
          imageProduct: '/products/la-de-pet.webp',
          nameProduct: 'Lã de PET',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/la-de-pet-m48-120-x-250-m-060-c2-30-m',
          textBadge: 'Sustentável',
          descriptionProduct: 'Isolante acústico ecológico para tratamentos modernos.'
        },
        {
          id: 3,
          productId: 'la-de-rocha',
          imageProduct: '/products/la-de-rocha.webp',
          nameProduct: 'Lã de Rocha',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/la-de-rocha-32-kg-50-mm-4.32-m2-la-rocha-pl-6',
          textBadge: 'Difusão',
          descriptionProduct: 'Material difusor para controle de reflexões sonoras.'
        },
        {
          id: 4,
          productId: 'espuma-acustica',
          imageProduct: '/products/espuma-acustica.webp',
          nameProduct: 'Espuma Acústica',
          textBadge: 'Absorção pontual',
          descriptionProduct: 'Espuma para absorção em frequências médias e altas.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="acoustic" slot="after-products" />
    <LibraryHighlight topic="acoustic" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/forro-nexacustic.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-tratamento-acustico-fast-sistemas-construtivos-1.webp',
          alt: 'Estúdio com tratamento acústico'
        },
        {
          id: 2,
          image: '/products/cenario-tratamento-acustico-fast-sistemas-construtivos-2.webp',
          alt: 'Auditório tratado acusticamente'
        },
        {
          id: 3,
          image: '/products/cenario-tratamento-acustico-fast-sistemas-construtivos-3.webp',
          alt: 'Sala de reunião com painéis acústicos'
        },
        {
          id: 4,
          image: '/products/cenario-tratamento-acustico-fast-sistemas-construtivos-4.webp',
          alt: 'Home theater com tratamento'
        },
      ]}
      title="Descubra as vantagens do Tratamento Acústico"
      benefits={[
        {
          id: 1,
          icon: SpeakerSimpleSlashIcon,
          title: 'Silêncio Blindado',
          description: 'Elimine ruídos externos e distrações indesejadas, garantindo a privacidade total e a paz que um ambiente de alto padrão exige.'
        },
        {
          id: 2,
          icon: WaveformIcon,
          title: 'Clareza de Voz',
          description: 'Acabe com o eco que distorce a fala e cansa os ouvidos, garantindo que cada palavra seja ouvida com nitidez e precisão milimétrica'
        },
        {
          id: 3,
          icon: PaintBrushIcon,
          title: 'Design de Alta Performance.',
          description: 'Integre tecnologia acústica de ponta à estética do seu projeto, valorizando o imóvel com soluções que unem beleza e funcionalidade técnica.'
        },
        {
          id: 4,
          icon: ChartLineUpIcon,
          title: 'Foco Ininterrupto.',
          description: 'Transforme salas de reunião e escritórios em espaços de alta performance, onde o silêncio inteligente trabalha a favor da sua concentração.'
        },
      ]}
      colorCompany="#ffca00"
    />
    </LazySection>
    <Range />
    <LazySection minHeight="300px">
      <LazyPartnershipsSection />
    </LazySection>
    <div style={{marginBottom: '-38px'}}></div>
    <LazySection minHeight="400px">
      <LazyAboutSection />
    </LazySection>
    <LazySection minHeight="400px">
    <LazyCasesServicePage 
      gallery
      title="Tratamento Acústico"
      description="Conheça projetos de tratamento acústico executados pela Fast Sistemas."
      items={[
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-1.webp",
          type: "Tratamento Acústico",
          href: "/acustica/tratamento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-2.webp",
          type: "Tratamento Acústico",
          href: "/acustica/tratamento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-3.webp",
          type: "Tratamento Acústico",
          href: "/acustica/tratamento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-4.webp",
          type: "Tratamento Acústico",
          href: "/acustica/tratamento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-5.webp",
          type: "Tratamento Acústico",
          href: "/acustica/tratamento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-6.webp",
          type: "Tratamento Acústico",
          href: "/acustica/tratamento-acustico"
        }
      ]}
    />
    </LazySection>
  </>
}
