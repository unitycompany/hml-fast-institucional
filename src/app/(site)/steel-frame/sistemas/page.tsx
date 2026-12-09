"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { CurrencyDollarIcon, LightningIcon, LeafIcon, PackageIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function SteelFrameSistemasPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/icon-fast-sistemas-construtivos.svg'
      companyTitle='Fast: a solução completa em Steel Frame'
      companyDescription='A Fast é referência em soluções completas para construção a seco e steel frame.'
      colorCompany='#d21217'
      titleBefore='Sistemas Steel Frame:'
      titleImage='/textures/glasroc.webp'
      titleAfter='a solução completa para sua obra'
      description="Integre perfis, placas e acabamentos em um único sistema de alta performance e máxima eficiência."
      productImage="/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp"
      graficTitle="Precisão"
      graficDescription="Redução de Resíduos"
      graficPercentage={95}
      advantages={[
        {
          number: 100,
          title: 'Aço Normatizado',
          description: 'Aço certificado para garantir segurança estrutural.'
        },
        {
          number: 75,
          title: 'Mais Leveza',
          description: 'Sistema 75% mais leve que a construção convencional.'
        }
      ]}
    />
    <SistemaExplicado rota="/steel-frame/sistemas" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Sistemas Steel Frame"
      imageProductFixed="/products/placa-glasroc.webp"
      badgeProductFixed="Acabamento"
      titleProductFixed="Placa Glasroc X"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/placa-glasroc-12.5-1.20-x-2.40-placo"
      descriptionProductFixed="Placa de gesso acartonado resistente à umidade, ideal para sistemas de paredes e forros em steel frame."
      colorCompany="#d21217"
      carouselItems={[
        {
          id: 1,
          productId: 'malha-grx',
          imageProduct: '/products/malha-grx.webp',
          nameProduct: 'Malha GRX',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-junta-de-dilatacao-vertical-grx-placo-25-m',
          textBadge: 'Reforço estrutural',
          descriptionProduct: 'Malha de fibra de vidro para reforço de juntas e fissuras em sistemas steel frame.'
        },
        {
          id: 2,
          productId: 'malha-grx-para-juntas',
          imageProduct: '/products/malha-grx-para-juntas.webp',
          nameProduct: 'Malha GRX para Juntas',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-junta-de-dilatacao-vertical-grx-placo-25-m',
          textBadge: 'Reforço de juntas',
          descriptionProduct: 'Malha de fibra de vidro específica para reforço de juntas em sistemas steel frame.'
        },
        {
          id: 3,
          productId: 'basecoat',
          imageProduct: '/products/basecoat.webp',
          nameProduct: 'Basecoat Junta Rápida',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-basecoat-glasroc-grx-20-kg-placo',
          textBadge: 'Acabamento',
          descriptionProduct: 'Massa de acabamento para juntas, acabamento liso e resistente em sistemas steel frame.'
        },
        {
          id: 4,
          productId: 'primer',
          imageProduct: '/products/primer.webp',
          nameProduct: 'Primer de Preparação',
          textBadge: 'Preparação de superfícies',
          descriptionProduct: 'Primer para preparação de superfícies antes da aplicação de acabamentos em sistemas steel frame.'
        },
        {
          id: 5,
          productId: 'delimitador-de-juntas',
          imageProduct: '/products/delimitador-de-juntas.webp',
          nameProduct: 'Delimitador de Juntas',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/cordao-delimitador-cimenticio-brasilit-100-m',
          textBadge: 'Organização de obra',
          descriptionProduct: 'Fita adesiva para delimitação de juntas e organização do canteiro de obras em sistemas steel frame.'
        },
        {
          id: 6,
          productId: 'perfil-steel-frame',
          imageProduct: '/products/perfil-de-steel-frame.webp',
          nameProduct: 'Perfil Steel Frame',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil metálico galvanizado utilizado como estrutura principal em sistemas steel frame.'
        },
        {
          id: 7,
          productId: 'malha-grx-para-juntas',
          imageProduct: '/products/malha-grx-para-juntas.webp',
          nameProduct: 'Malha GRX para Juntas',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-junta-de-dilatacao-vertical-grx-placo-25-m',
          textBadge: 'Reforço de juntas',
          descriptionProduct: 'Malha de fibra de vidro específica para reforço de juntas em sistemas steel frame.'
        },
        {
          id: 8,
          productId: 'tyvek',
          imageProduct: '/products/tyvek.webp',
          nameProduct: 'Tyvek HomeWrap',
          textBadge: 'Barreira de vapor',
          descriptionProduct: 'Membrana para proteção contra umidade e vento em sistemas steel frame.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="steel" slot="after-products" />
    <LibraryHighlight topic="steel" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/placa-glasroc.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-1.webp',
          alt: 'Sistema completo steel frame'
        },
        {
          id: 2,
          image: '/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-2.webp',
          alt: 'Integração de sistemas'
        },
        {
          id: 3,
          image: '/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp',
          alt: 'Montagem de sistema steel frame'
        },
        {
          id: 4,
          image: '/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-4.webp',
          alt: 'Sistema finalizado'
        },
      ]}
      title="Tecnologia Aliada a Performance"
      benefits={[
        {
          id: 1,
          icon: CurrencyDollarIcon,
          title: 'Lucro em Tempo Recorde',
          description: 'Encurte o tempo de obra em até 3x e comece a faturar meses antes da construção comum.'
        },
        {
          id: 2,
          icon: LightningIcon,
          title: 'Cronograma Blindado',
          description: 'Saiba exatamente quando a chave estará na mão, sem os atrasos crônicos da construção comum.'
        },
        {
          id: 3,
          icon: LeafIcon,
          title: 'Obra Sem Entulho',
          description: 'Elimine o desperdício com materiais calculados para a sua montagem exata.'
        },
        {
          id: 4,
          icon: PackageIcon,
          title: 'Logística Sincronizada',
          description: 'Receba tudo de uma vez e evite que a obra pare por falta de componentes.'
        },
      ]}
      colorCompany="#d21217"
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
      title="Sistemas Steel Frame"
      description="Conheça projetos que utilizaram sistemas integrados Steel Frame."
      items={[
        {
          image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-1.webp",
          type: "Sistemas Steel Frame",
          href: "/steel-frame/sistemas"
        },
        {
          image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-2.webp",
          type: "Sistemas Steel Frame",
          href: "/steel-frame/sistemas"
        },
        {
          image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp",
          type: "Sistemas Steel Frame",
          href: "/steel-frame/sistemas"
        },
        {
          image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-4.webp",
          type: "Sistemas Steel Frame",
          href: "/steel-frame/sistemas"
        },
        {
          image: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp",
          type: "Sistemas Steel Frame",
          href: "/steel-frame/sistemas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3 .webp",
          type: "Sistemas Steel Frame",
          href: "/steel-frame/sistemas"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/steel-frame/sistemas" />
    </>
}
