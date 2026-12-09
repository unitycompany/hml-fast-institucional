"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PackageIcon, CompassToolIcon, LightningIcon, TruckIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function DrywallPerfisPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/nova-metalica-icon.webp'
      companyTitle='Nova Metálica: a indústria dos perfis Fast'
      companyDescription='Sua parceira N°1 para soluções em Steel Frame, Drywall e estruturas metálicas no Brasil.'
      colorCompany='#179cd7'
      titleBefore='Base Blindada:'
      titleImage='/textures/perfil-drywall.webp'
      titleAfter='Estabilidade e Precisão Milimétrica'
      description="Construa com a segurança que o alto padrão exige: perfis de aço de alta performance que aceleram o cronograma e garantem o alinhamento perfeito de paredes e forros."
      productImage="/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-4.webp"
      graficTitle="Qualidade"
      graficDescription="Aço Galvanizado"
      graficPercentage={100}
      advantages={[
        {
          number: 75,
          title: 'Mais Agilidade',
          description: 'Encurte o tempo de estruturação em até 75% e antecipe a entrega final do seu projeto.'
        },
        {
          number: 100,
          title: 'Precisão Industrial',
          description: 'Perfis com encaixe milimétrico que garantem paredes e forros perfeitamente alinhados.'
        }
      ]}
    />
    <SistemaExplicado rota="/drywall/perfis" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Perfis de Drywall"
      imageProductFixed="/products/montante-drywall.webp"
      badgeProductFixed="Estrutura vertical"
      titleProductFixed="Montante para Drywall"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m"
      descriptionProductFixed="Perfil metálico vertical que forma a estrutura principal das paredes e divisórias de drywall."
      colorCompany="#179cd7"
      carouselItems={[
        {
          id: 1,
          productId: 'guia-drywall',
          imageProduct: '/products/guia-drywall.webp',
          nameProduct: 'Guia para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-drywall-g70-3.00-m',
          textBadge: 'Estrutura horizontal',
          descriptionProduct: 'Perfil metálico horizontal para fixação no piso e teto, guiando os montantes.'
        },
        {
          id: 2,
          productId: 'montante-drywall',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Montante para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
          textBadge: 'Estrutura vertical',
          descriptionProduct: 'Perfil metálico vertical que compõe a estrutura das paredes e divisórias.'
        },
        {
          id: 3,
          productId: 'canaleta-drywall',
          imageProduct: '/products/f530.webp',
          nameProduct: 'Canaleta para Drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-drywall-f530-3.00-m',
          textBadge: 'Estrutura de forro',
          descriptionProduct: 'Perfil utilizado na estruturação de forros e revestimentos em drywall.'
        },
        {
          id: 4,
          productId: 'parafuso-metal-metal',
          imageProduct: '/products/parafuso-metal-metal.webp',
          nameProduct: 'Parafuso Metal-Metal',
          textBadge: 'Fixação',
          descriptionProduct: 'Parafuso específico para conexão e fixação dos perfis metálicos entre si.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="drywall" slot="after-products" />
    <LibraryHighlight topic="drywall" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/montante-drywall.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-5.webp',
          alt: 'Estrutura de perfis para drywall'
        },
        {
          id: 2,
          image: '/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-2.webp',
          alt: 'Montagem de perfis drywall'
        },
        {
          id: 3,
          image: '/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-3.webp',
          alt: 'Perfis montados para parede drywall'
        },
        {
          id: 4,
          image: '/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-4.webp',
          alt: 'Detalhe de perfil drywall instalado'
        },
      ]}
      title="Tecnologia Aliada a Performance"
      benefits={[
        {
          id: 1,
          icon: PackageIcon,
          title: 'Logística Sincronizada',
          description: 'Receba o sistema completo de uma só vez e evite paradas desnecessárias por falta de componentes essenciais.'
        },
        {
          id: 2,
          icon: CompassToolIcon,
          title: 'Encaixe Milimétrico',
          description: 'Elimine o retrabalho e as improvisações com componentes fabricados para um alinhamento perfeito de paredes e forros.'
        },
        {
          id: 3,
          icon: LightningIcon,
          title: 'Montagem Sem Atraso',
          description: 'Ganhe velocidade real com uma estrutura leve e industrializada que encurta o prazo da obra em até 75% comparado à alvenaria.'
        },
        {
          id: 4,
          icon: TruckIcon,
          title: 'Logística de Engenharia',
          description: 'Receba o esqueleto completo do seu projeto de uma só vez, evitando paradas por falta de peças e garantindo a fluidez total do cronograma.'
        },
      ]}
      colorCompany="#179cd7"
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
      title="Perfis para Drywall"
      description="Conheça projetos que utilizam perfis de drywall de alta qualidade."
      items={[
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-5.webp",
          type: "Perfis Drywall",
          href: "/drywall/perfis"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-6.webp",
          type: "Perfis Drywall",
          href: "/drywall/perfis"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-4.webp",
          type: "Perfis Drywall",
          href: "/drywall/perfis"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-3.webp",
          type: "Perfis Drywall",
          href: "/drywall/perfis"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-1.webp",
          type: "Perfis Drywall",
          href: "/drywall/perfis"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-2.webp",
          type: "Perfis Drywall",
          href: "/drywall/perfis"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/drywall/perfis" />
    </>
}
