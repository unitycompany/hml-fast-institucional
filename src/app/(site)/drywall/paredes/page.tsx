"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PaintBrushIcon, LeafIcon, FireIcon, ClockIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function DrywallParedesPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle='Placo: Parceira Oficial Fast.'
      companyDescription='A Placo Saint-Gobain é líder mundial em soluções de drywall e construção a seco.'
      colorCompany='#005EB7'
      titleBefore='Paredes de Drywall:'
      titleImage='/textures/parede-de-drywall.webp'
      titleAfter='versatilidade com performance superior'
      description="Crie ambientes inteligentes com rapidez, acabamento impecável e o isolamento de alta eficiência que sua obra exige."
      productImage="/others/cenario-com-parede-de-drywall-fast-sistemas-construtivos.webp"
      graficTitle="Limpeza"
      graficDescription="Menos Entulho"
      graficPercentage={95}
      advantages={[
        {
          number: 75,
          title: 'Mais Agilidade',
          description: 'Montagem até 75% mais rápida que a alvenaria tradicional.'
        },
        {
          number: 60,
          title: 'Mais Isolamento',
          description: 'Redução de ruídos até 60% superior às paredes comuns.'
        }
      ]}
    />
    <SistemaExplicado rota="/drywall/paredes" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Paredes de Drywall"
      imageProductFixed="/products/placa-de-drywall.webp"
      badgeProductFixed="Placa principal"
      titleProductFixed="Placa de Gesso Standard"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/placa-st-13-0.60-m-x-2.00-m-placo"
      descriptionProductFixed="Placa de gesso para paredes internas em ambientes secos, base do sistema drywall."
      colorCompany="#005EB7"
      carouselItems={[
        {
          id: 1,
          productId: 'montante-drywall',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Montante para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
          textBadge: 'Estrutura vertical',
          descriptionProduct: 'Perfil metálico vertical que forma a estrutura das paredes.'
        },
        {
          id: 2,
          productId: 'guia-drywall',
          imageProduct: '/products/guia-drywall.webp',
          nameProduct: 'Guia para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-drywall-g70-3.00-m',
          textBadge: 'Estrutura horizontal',
          descriptionProduct: 'Perfil metálico horizontal para fixação no piso e teto.'
        },
        {
          id: 3,
          productId: 'la-de-vidro',
          imageProduct: '/products/la-de-vidro.webp',
          nameProduct: 'Lã de Vidro',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m',
          textBadge: 'Isolamento',
          descriptionProduct: 'Isolante termoacústico para preenchimento das paredes.'
        },
        {
          id: 4,
          productId: 'la-de-rocha',
          imageProduct: '/products/la-de-rocha.webp',
          nameProduct: 'Lã de Rocha',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/la-de-rocha-32-kg-50-mm-4.32-m2-la-rocha-pl-6',
          textBadge: 'Isolamento',
          descriptionProduct: 'Isolante termoacústico para preenchimento das paredes.'
        },
        {
          id: 5,
          productId: 'placa-rf',
          imageProduct: '/products/placa-rf.webp',
          nameProduct: 'Placa RF',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-rf-13-1.80-m-placo',
          textBadge: 'Resistência ao Fogo',
          descriptionProduct: 'Ideal para aumentar a resistência ao fogo das paredes.'
        },
        {
          id: 6,
          productId: 'placa-ru',
          imageProduct: '/products/placa-ru.webp',
          nameProduct: 'Placa RU',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-ru-13-1.80-m-placo',
          textBadge: 'Resistência à Umidade',
          descriptionProduct: 'Ideal para áreas úmidas, oferecendo resistência à umidade.'
        },
        {
          id: 7,
          productId: 'parafuso-metal-metal',
          imageProduct: '/products/parafuso-metal-metal.webp',
          nameProduct: 'Parafuso Metal-Metal',
          textBadge: 'Fixação',
          descriptionProduct: 'Parafuso específico para fixação em estruturas metálicas.'
        },
        {
          id: 8,
          productId: 'banda-acustica',
          imageProduct: '/products/banda-acustica.webp',
          nameProduct: 'Banda Acústica',
          textBadge: 'Isolamento',
          descriptionProduct: 'Ideal para reduzir a transmissão de ruídos entre ambientes.'
        },
        {
          id: 9,
          productId: 'fita-papel',
          imageProduct: '/products/fita-de-papel.webp',
          nameProduct: 'Fita de Papel',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/fita-de-papel-para-junta-drywall-150m-placo',
          textBadge: 'Acabamento',
          descriptionProduct: 'Fita utilizada para acabamento e reforço das juntas entre placas.'
        },
        {
          id: 10,
          productId: 'massa-drywall',
          imageProduct: '/products/massa-de-drywall.webp',
          nameProduct: 'Massa de Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg',
          textBadge: 'Acabamento',
          descriptionProduct: 'Massa utilizada para acabamento e nivelamento das juntas entre placas.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="drywall" slot="after-products" />
    <LibraryHighlight topic="drywall" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/placa-de-drywall.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-parade-de-drywall-1.webp',
          alt: 'Parede de drywall em escritório'
        },
        {
          id: 2,
          image: '/products/cenario-parade-de-drywall-2.webp',
          alt: 'Divisória drywall residencial'
        },
        {
          id: 3,
          image: '/products/cenario-parade-de-drywall-3.webp',
          alt: 'Instalação de parede drywall'
        },
        {
          id: 4,
          image: '/products/cenario-parade-de-drywall-4.webp',
          alt: 'Acabamento de parede drywall'
        },
      ]}
      title="Tecnologia Aliada a Performance"
      benefits={[
        {
          id: 1,
          icon: ClockIcon,
          title: 'Cronograma Acelerado',
          description: 'Elimine meses de espera na obra e coloque seu investimento para render muito antes do previsto.'
        },
        {
          id: 2,
          icon: PaintBrushIcon,
          title: 'Paredes Prontas para Pintar',
          description: 'Elimine etapas intermediárias e custos extras com uma solução que já vem pronta para receber a decoração final.'
        },
        {
          id: 3,
          icon: FireIcon,
          title: 'Resistência Blindada',
          description: 'Garanta segurança real com placas específicas para cada necessidade, de resistência ao fogo até proteção contra umidade.'
        },
        {
          id: 4,
          icon: LeafIcon,
          title: 'Canteiro Inteligente',
          description: 'Reduza o peso na estrutura e elimine o entulho com um sistema de montagem seco, limpo e preciso.'
        },
      ]}
      colorCompany="#005EB7"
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
      title="Paredes de Drywall"
      description="Conheça projetos com paredes de drywall executados pela Fast Sistemas."
      items={[
        {
          image: "/products/cenario-parade-de-drywall-1.webp",
          type: "Paredes Drywall",
          href: "/drywall/paredes"
        },
        {
          image: "/products/cenario-parade-de-drywall-2.webp",
          type: "Paredes Drywall",
          href: "/drywall/paredes"
        },
        {
          image: "/products/cenario-parade-de-drywall-3.webp",
          type: "Paredes Drywall",
          href: "/drywall/paredes"
        },
        {
          image: "/products/cenario-parade-de-drywall-4.webp",
          type: "Paredes Drywall",
          href: "/drywall/paredes"
        }
        ,
        {
          image: "/products/cenario-parade-de-drywall-5.webp",
          type: "Paredes Drywall",
          href: "/drywall/paredes"
        }
        ,
        {
          image: "/products/cenario-parade-de-drywall-6.webp",
          type: "Paredes Drywall",
          href: "/drywall/paredes"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/drywall/paredes" />
    </>
}
