"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon, FireIcon, ThermometerIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function LaDeRochaPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/icon-fast-sistemas-construtivos.svg'
      companyTitle='Gesla: Fornecedor Oficial Fast.'
      companyDescription='A Fast é referência em soluções de isolamento térmico e acústico com lã de rocha.'
      colorCompany='#d40511'
      titleBefore='Blindagem de Alto Padrão:'
      titleImage='/textures/la-de-rocha.webp'
      titleAfter='o Escudo que Protege sua Obra Contra Tudo.'
      description="Tenha o máximo em segurança contra incêndio e o silêncio absoluto que só a alta densidade da lã de rocha entrega para projetos de alto padrão."
      productImage="/others/parede-de-la-de-rocha-fast-sistemas-construtivos.webp"
      graficTitle="Segurança Extrema"
      graficDescription="Incombustível"
      graficPercentage={100}
      advantages={[
        {
          number: 100,
          title: 'Mais Proteção',
          description: 'A lã de rocha suporta mais de 1000°C sem derreter, criando uma barreira de fogo definitiva para proteger o seu patrimônio.'
        },
        {
          number: 95,
          title: 'Mais Silêncio',
          description: 'Com NRC de até 0.95, você elimina ruídos pesados e garante a paz absoluta que o alto padrão exige na obra.'
        }
      ]}
    />
    <SistemaExplicado rota="/acustica/la-de-rocha" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Lã de Rocha"
      imageProductFixed="/products/la-de-rocha.webp"
      badgeProductFixed="Produto principal"
      titleProductFixed="Lã de Rocha"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/la-de-rocha-32-kg-50-mm-4.32-m2-la-rocha-pl-6"
      descriptionProductFixed="Isolante mineral fabricado a partir de rochas vulcânicas, com máxima resistência ao fogo."
      colorCompany="#d40511"
      carouselItems={[
        {
          id: 1,
          productId: 'placa-rf-drywall',
          imageProduct: '/products/placa-rf.webp',
          nameProduct: 'Placa RF (Resistente ao Fogo)',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-rf-13-1.80-m-placo',
          textBadge: 'Proteção contra fogo',
          descriptionProduct: 'Placa de gesso com núcleo reforçado para áreas com exigência de resistência ao fogo.'
        },
        {
          id: 2,
          productId: 'montante-drywall-rocha',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Montante para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil metálico para estruturação de paredes com lã de rocha.'
        },
        {
          id: 3,
          productId: 'guia-drywall-rocha',
          imageProduct: '/products/guia-drywall.webp',
          nameProduct: 'Guia para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-drywall-g70-3.00-m',
          textBadge: 'Base estrutural',
          descriptionProduct: 'Perfil horizontal para fixação no piso e teto.'
        },
        {
          id: 4,
          productId: 'massa-drywall-rocha',
          imageProduct: '/products/massa-de-drywall.webp',
          nameProduct: 'Massa para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg',
          textBadge: 'Acabamento',
          descriptionProduct: 'Massa para tratamento de juntas e acabamento final.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="acoustic" slot="after-products" />
    <LibraryHighlight topic="acoustic" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/la-de-rocha.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-la-de-rocha-fast-sistemas-construtivos-1.webp',
          alt: 'Lã de rocha em parede corta-fogo'
        },
        {
          id: 2,
          image: '/products/cenario-la-de-rocha-fast-sistemas-construtivos-2.webp',
          alt: 'Aplicação industrial de lã de rocha'
        },
        {
          id: 3,
          image: '/products/cenario-la-de-rocha-fast-sistemas-construtivos-3.webp',
          alt: 'Isolamento com lã de rocha'
        },
        {
          id: 4,
          image: '/products/cenario-la-de-rocha-fast-sistemas-construtivos-4.webp',
          alt: 'Proteção térmica com lã de rocha'
        },
      ]}
      title="Descubra as vantagens da Lã de Rocha"
      benefits={[
        {
          id: 1,
          icon: ShieldCheckIcon,
          title: 'Estrutura Imbatível.',
          description: 'Uma obra que não envelhece. A rocha não apodrece e blinda suas paredes contra o mofo, garantindo saúde e integridade por décadas.'
        },
        {
          id: 2,
          icon: FireIcon,
          title: 'Fortaleza Contra o Fogo.',
          description: 'Proteja o que importa com a barreira de rocha que ignora 1000°C e blinda seu patrimônio contra incêndios.'
        },
        {
          id: 3,
          icon: SpeakerSimpleSlashIcon,
          title: 'Paz Inegociável.',
          description: 'Bloqueie 95% dos ruídos externos e garanta o silêncio absoluto. Transforme sua casa no santuário de tranquilidade que você merece.'
        },
        {
          id: 4,
          icon: ThermometerIcon,
          title: 'Refúgio Térmico.',
          description: 'Assuma o controle total da temperatura. Mantenha sua casa fresca o ano todo e reduza drasticamente os custos com ar-condicionado.'
        },
      ]}
      colorCompany="#d40511"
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
      title="Acústica com Lã de Rocha"
      description="Conheça projetos com lã de rocha executados pela Fast Sistemas."
      items={[
        {
          image: "/products/cenario-la-de-rocha-fast-sistemas-construtivos-1.webp",
          type: "Lã de Rocha",
          href: "/acustica/la-de-rocha"
        },
        {
          image: "/products/cenario-la-de-rocha-fast-sistemas-construtivos-2.webp",
          type: "Lã de Rocha",
          href: "/acustica/la-de-rocha"
        },
        {
          image: "/products/cenario-la-de-rocha-fast-sistemas-construtivos-3.webp",
          type: "Lã de Rocha",
          href: "/acustica/la-de-rocha"
        },
        {
          image: "/products/cenario-la-de-rocha-fast-sistemas-construtivos-4.webp",
          type: "Lã de Rocha",
          href: "/acustica/la-de-rocha"
        },
        {
          image: "/others/parede-de-la-de-rocha-fast-sistemas-construtivos.webp",
          type: "Lã de Rocha",
          href: "/acustica/la-de-rocha"
        },
        {
          image: "/others/parede-de-la-de-rocha-fast-sistemas-construtivos-3.webp",
          type: "Lã de Rocha",
          href: "/acustica/la-de-rocha"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/acustica/la-de-rocha" />
    </>
}
