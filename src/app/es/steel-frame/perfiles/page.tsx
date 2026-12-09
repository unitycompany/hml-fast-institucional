"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PackageIcon, CompassToolIcon, ShieldCheckIcon, RecycleIcon } from "@phosphor-icons/react/dist/ssr";
import Range from "@/app/(site)/_components/Range";
import HeroDetailsSection from "@/app/(site)/_sections/details/HeroDetailsSection";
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
      companyTitle='Nova Metálica: la industria de los perfiles Fast.'
      companyDescription='Tu socia N°1 en soluciones de Steel Frame y estructuras metálicas en Brasil.'
      colorCompany='#179cd7'
      titleBefore='Perfiles Steel Frame:'
      titleImage='/textures/perfil.webp'
      titleAfter='la base sólida y precisa de tu obra.'
      description="Gana agilidad con perfiles a medida (Ingenierizados) o en stock (Stick). Máxima resistencia con acero certificado."
      productImage="/products/cenario-de-perfis-da-fast-sistemas-construtivos-1.webp"
      graficTitle="Precisión"
      graficDescription="Aprovechamiento"
      graficPercentage={100}
      advantages={[
        {
          number: 100,
          title: 'Acero normalizado',
          description: 'Acero certificado para garantizar seguridad estructural.'
        },
        {
          number: 50,
          title: 'Más ligereza',
          description: 'Estructura 50% más liviana que la mampostería.'
        }
      ]}
    />
    <SistemaExplicado rota="/steel-frame/perfis" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para perfiles Steel Frame"
      imageProductFixed="/products/montante-steel-frame.webp"
      badgeProductFixed="Estructura principal"
      titleProductFixed="Perfil montante Steel Frame"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/perfil-montante-de-steel-frame-sf-140-x-095-mm-300-m"
      descriptionProductFixed="Perfil metálico galvanizado vertical que compone la estructura principal de las paredes y paneles en Steel Frame."
      colorCompany="#179cd7"
      carouselItems={[
        {
          id: 1,
          productId: 'guia-steel-frame',
          imageProduct: '/products/guia-steel-frame.webp',
          nameProduct: 'Perfil guía Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-steel-frame-sf-90-x-0.80-mm-3.00-m',
          textBadge: 'Estructura horizontal',
          descriptionProduct: 'Perfil metálico galvanizado que sirve de base horizontal para fijación en piso y techo.'
        },
        {
          id: 2,
          productId: 'montante-steel-frame',
          imageProduct: '/products/montante-steel-frame.webp',
          nameProduct: 'Perfil montante Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-montante-de-steel-frame-sf-140-x-095-mm-300-m',
          textBadge: 'Estructura vertical',
          descriptionProduct: 'Perfil metálico galvanizado que compone la estructura vertical de los paneles.'
        },
        {
          id: 3,
          productId: 'perfil-de-steel-frame',
          imageProduct: '/products/perfil-de-steel-frame.webp',
          nameProduct: 'Perfil estructural Steel Frame',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil estructural para componer paneles de pared, losa y cubierta.'
        },
        {
          id: 4,
          productId: 'parafuso-steel-frame',
          imageProduct: '/products/parafuso-steel-frame.webp',
          nameProduct: 'Tornillo Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/parafuso-steel-frame-broca-4.2-x-19-mm',
          textBadge: 'Fijación',
          descriptionProduct: 'Tornillo específico para fijar y conectar los perfiles en la estructura.'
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
          alt: 'Estructura en perfiles de steel frame'
        },
        {
          id: 2,
          image: '/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos.webp',
          alt: 'Montaje de perfiles de steel frame'
        },
        {
          id: 3,
          image: '/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-after.webp',
          alt: 'Perfiles galvanizados montados'
        },
        {
          id: 4,
          image: '/others/fachada-de-steel-frame-telhado-fast-sistemas-construtivos.webp',
          alt: 'Detalle de perfil de steel frame'
        },
      ]}
      title="Tecnología aliada al rendimiento"
      benefits={[
        {
          id: 1,
          icon: PackageIcon,
          title: 'Perfil Stick',
          description: 'Disponibilidad inmediata con barras estándar para ajustes directos en la obra.'
        },
        {
          id: 2,
          icon: CompassToolIcon,
          title: 'Perfil Ingenierizado',
          description: 'Piezas cortadas, perforadas e identificadas a medida para tu proyecto.'
        },
        {
          id: 3,
          icon: ShieldCheckIcon,
          title: 'Acero normalizado',
          description: 'Seguridad estructural con perfiles certificados fabricados con acero 100% brasileño.'
        },
        {
          id: 4,
          icon: RecycleIcon,
          title: 'Aprovechamiento total',
          description: 'Ahorro real con el modelo ingenierizado: sin sobrantes y sin desperdicio.'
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
      title="Perfiles para Steel Frame"
      description="Conoce proyectos construidos con perfiles de Steel Frame de alta calidad."
      items={[
        {
          image: "/others/fachada-de-steel-frame-telhado-fast-sistemas-construtivos.webp",
          type: "Perfiles Steel Frame",
          href: "/es/steel-frame/perfiles"
        },
        {
          image: "/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos-after.webp",
          type: "Perfiles Steel Frame",
          href: "/es/steel-frame/perfiles"
        },
        {
          image: "/others/fachada-de-steel-frame-residencial-fast-sistemas-construtivos.webp",
          type: "Perfiles Steel Frame",
          href: "/es/steel-frame/perfiles"
        },
        {
          image: "/others/fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
          type: "Perfiles Steel Frame",
          href: "/es/steel-frame/perfiles"
        },
        {
          image: "/products/cenario-de-perfis-da-fast-sistemas-construtivos-1.webp",
          type: "Perfiles Steel Frame",
          href: "/es/steel-frame/perfiles"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
          type: "Perfiles Steel Frame",
          href: "/es/steel-frame/perfiles"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/steel-frame/perfis" />
    </>
}
