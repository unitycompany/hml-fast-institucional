"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PackageIcon, CompassToolIcon, ShieldCheckIcon, RecycleIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function SteelFramePerfisPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/nova-metalica-icon.webp'
      companyTitle='Nova Metálica: a indústria dos perfis Fast.'
      companyDescription='Sua parceira N°1 para soluções em Steel Frame e estruturas metálicas no Brasil.'
      colorCompany='#179cd7'
      titleBefore='Perfis Steel Frame:'
      titleImage='/textures/perfil.webp'
      titleAfter='a base sólida e precisa da sua obra.'
      description="Ganhe agilidade com perfis sob medida (Engenheirados) ou em estoque (Stick). Resistência máxima com aço certificado."
      productImage="/products/cenario-de-perfis-da-fast-sistemas-construtivos-1.webp"
      graficTitle="Precisão"
      graficDescription="Aproveitamento"
      graficPercentage={100}
      advantages={[
        {
          number: 100,
          title: 'Aço Normatizado',
          description: 'Aço certificado para garantir segurança estrutural..'
        },
        {
          number: 50,
          title: 'Mais Leveza',
          description: 'Estrutura 50% mais leve que a alvenaria.'
        }
      ]}
    />
    <SistemaExplicado rota="/steel-frame/perfis" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Perfis Steel Frame"
      imageProductFixed="/products/montante-steel-frame.webp"
      badgeProductFixed="Estrutura principal"
      titleProductFixed="Perfil Montante Steel Frame"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/perfil-montante-de-steel-frame-sf-140-x-095-mm-300-m"
      descriptionProductFixed="Perfil metálico galvanizado vertical que compõe a estrutura principal das paredes e painéis em Steel Frame."
      colorCompany="#179cd7"
      carouselItems={[
        {
          id: 1,
          productId: 'guia-steel-frame',
          imageProduct: '/products/guia-steel-frame.webp',
          nameProduct: 'Perfil Guia Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-steel-frame-sf-90-x-0.80-mm-3.00-m',
          textBadge: 'Estrutura horizontal',
          descriptionProduct: 'Perfil metálico galvanizado que serve como base horizontal para fixação no piso e teto.'
        },
        {
          id: 2,
          productId: 'montante-steel-frame',
          imageProduct: '/products/montante-steel-frame.webp',
          nameProduct: 'Perfil Montante Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-montante-de-steel-frame-sf-140-x-095-mm-300-m',
          textBadge: 'Estrutura vertical',
          descriptionProduct: 'Perfil metálico galvanizado que compõe a estrutura vertical dos painéis.'
        },
        {
          id: 3,
          productId: 'perfil-de-steel-frame',
          imageProduct: '/products/perfil-de-steel-frame.webp',
          nameProduct: 'Perfil Estrutural Steel Frame',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil estrutural para composição de painéis de parede, laje e cobertura.'
        },
        {
          id: 4,
          productId: 'parafuso-steel-frame',
          imageProduct: '/products/parafuso-steel-frame.webp',
          nameProduct: 'Parafuso Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/parafuso-steel-frame-broca-4.2-x-19-mm',
          textBadge: 'Fixação',
          descriptionProduct: 'Parafuso específico para fixação e conexão dos perfis na estrutura.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="steel" slot="after-products" />
    <LibraryHighlight topic="steel" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/montante-steel-frame.webp"
      galeryItems={[
        {
          id: 1,
          image: '/others/fachada-de-steel-frame-fast-sistemas-construtivos-2.webp',
          alt: 'Estrutura em perfis de steel frame'
        },
        {
          id: 2,
          image: '/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos.webp',
          alt: 'Montagem de perfis steel frame'
        },
        {
          id: 3,
          image: '/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-after.webp',
          alt: 'Perfis galvanizados montados'
        },
        {
          id: 4,
          image: '/others/fachada-de-steel-frame-telhado-fast-sistemas-construtivos.webp',
          alt: 'Detalhe de perfil steel frame'
        },
      ]}
      title="Tecnologia Aliada a Performance"
      benefits={[
        {
          id: 1,
          icon: PackageIcon,
          title: 'Perfil Sticky',
          description: 'Disponibilidade imediata com barras padrão para ajustes diretos na obra.'
        },
        {
          id: 2,
          icon: CompassToolIcon,
          title: 'Perfil Engenheirado',
          description: 'Peças cortadas, furadas e identificadas sob medida para o seu projeto.'
        },
        {
          id: 3,
          icon: ShieldCheckIcon,
          title: 'Aço Normatizado',
          description: 'Segurança estrutural com perfis certificados fabricados com Aço 100% Nacional.'
        },
        {
          id: 4,
          icon: RecycleIcon,
          title: 'Aproveitamento Total',
          description: 'Economia real com o modelo engenheirado: sem sobras e sem desperdício.'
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
      title="Perfis para Steel Frame"
      description="Conheça projetos construídos com perfis de Steel Frame de alta qualidade."
      items={[
        {
          image: "/others/fachada-de-steel-frame-telhado-fast-sistemas-construtivos.webp",
          type: "Perfis Steel Frame",
          href: "/steel-frame/perfis"
        },
        {
          image: "/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-after.webp",
          type: "Perfis Steel Frame",
          href: "/steel-frame/perfis"
        },
        {
          image: "/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos.webp",
          type: "Perfis Steel Frame",
          href: "/steel-frame/perfis"
        },
        {
          image: "/others/fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
          type: "Perfis Steel Frame",
          href: "/steel-frame/perfis"
        },
        {
          image: "/products/cenario-de-perfis-da-fast-sistemas-construtivos-1.webp",
          type: "Perfis Steel Frame",
          href: "/steel-frame/perfis"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
          type: "Perfis Steel Frame",
          href: "/steel-frame/perfis"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/steel-frame/perfis" />
    </>
}
