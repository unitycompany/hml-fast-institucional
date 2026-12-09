"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PackageIcon, CompassToolIcon, LightningIcon, TruckIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function DrywallPerfisPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/nova-metalica-icon.webp'
      companyTitle='Nova Metálica: la industria de los perfiles Fast'
      companyDescription='Tu socia N°1 en soluciones de Steel Frame, Drywall y estructuras metálicas en Brasil.'
      colorCompany='#179cd7'
      titleBefore='Base blindada:'
      titleImage='/textures/perfil-drywall.webp'
      titleAfter='Estabilidad y precisión milimétrica'
      description="Construye con la seguridad que exige el alto nivel: perfiles de acero de alto rendimiento que aceleran el cronograma y garantizan la alineación perfecta de paredes y cielorrasos."
      productImage="/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-4.webp"
      graficTitle="Calidad"
      graficDescription="Acero galvanizado"
      graficPercentage={100}
      advantages={[
        {
          number: 75,
          title: 'Más agilidad',
          description: 'Acorta el tiempo de estructuración hasta en un 75% y adelanta la entrega final de tu proyecto.'
        },
        {
          number: 100,
          title: 'Precisión industrial',
          description: 'Perfiles con encastre milimétrico que garantizan paredes y cielorrasos perfectamente alineados.'
        }
      ]}
    />
    <SistemaExplicado rota="/drywall/perfis" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para perfiles de drywall"
      imageProductFixed="/products/montante-drywall.webp"
      badgeProductFixed="Estructura vertical"
      titleProductFixed="Montante para drywall"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m"
      descriptionProductFixed="Perfil metálico vertical que forma la estructura principal de las paredes y divisorias de drywall."
      colorCompany="#179cd7"
      carouselItems={[
        {
          id: 1,
          productId: 'guia-drywall',
          imageProduct: '/products/guia-drywall.webp',
          nameProduct: 'Guía para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-drywall-g70-3.00-m',
          textBadge: 'Estructura horizontal',
          descriptionProduct: 'Perfil metálico horizontal para fijación en piso y techo, que guía los montantes.'
        },
        {
          id: 2,
          productId: 'montante-drywall',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Montante para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
          textBadge: 'Estructura vertical',
          descriptionProduct: 'Perfil metálico vertical que compone la estructura de las paredes y divisorias.'
        },
        {
          id: 3,
          productId: 'canaleta-drywall',
          imageProduct: '/products/f530.webp',
          nameProduct: 'Canaleta para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-drywall-f530-3.00-m',
          textBadge: 'Estructura de cielorraso',
          descriptionProduct: 'Perfil utilizado en la estructuración de cielorrasos y revestimientos de drywall.'
        },
        {
          id: 4,
          productId: 'parafuso-metal-metal',
          imageProduct: '/products/parafuso-metal-metal.webp',
          nameProduct: 'Tornillo metal-metal',
          textBadge: 'Fijación',
          descriptionProduct: 'Tornillo específico para conectar y fijar los perfiles metálicos entre sí.'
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
          alt: 'Estructura de perfiles para drywall'
        },
        {
          id: 2,
          image: '/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-2.webp',
          alt: 'Montaje de perfiles de drywall'
        },
        {
          id: 3,
          image: '/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-3.webp',
          alt: 'Perfiles montados para pared de drywall'
        },
        {
          id: 4,
          image: '/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-4.webp',
          alt: 'Detalle de perfil de drywall instalado'
        },
      ]}
      title="Tecnología aliada al rendimiento"
      benefits={[
        {
          id: 1,
          icon: PackageIcon,
          title: 'Logística sincronizada',
          description: 'Recibe el sistema completo de una sola vez y evita paradas innecesarias por falta de componentes esenciales.'
        },
        {
          id: 2,
          icon: CompassToolIcon,
          title: 'Encastre milimétrico',
          description: 'Elimina el retrabajo y las improvisaciones con componentes fabricados para una alineación perfecta de paredes y cielorrasos.'
        },
        {
          id: 3,
          icon: LightningIcon,
          title: 'Montaje sin demoras',
          description: 'Gana velocidad real con una estructura liviana e industrializada que acorta el plazo de la obra hasta en un 75% frente a la mampostería.'
        },
        {
          id: 4,
          icon: TruckIcon,
          title: 'Logística de ingeniería',
          description: 'Recibe el esqueleto completo de tu proyecto de una sola vez, evitando paradas por falta de piezas y garantizando la fluidez total del cronograma.'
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
      title="Perfiles para drywall"
      description="Conoce proyectos que utilizan perfiles de drywall de alta calidad."
      items={[
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-5.webp",
          type: "Perfiles de drywall",
          href: "/es/drywall/perfiles"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-6.webp",
          type: "Perfiles de drywall",
          href: "/es/drywall/perfiles"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-4.webp",
          type: "Perfiles de drywall",
          href: "/es/drywall/perfiles"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-3.webp",
          type: "Perfiles de drywall",
          href: "/es/drywall/perfiles"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-1.webp",
          type: "Perfiles de drywall",
          href: "/es/drywall/perfiles"
        },
        {
          image: "/products/cenario-divisoria-de-drywall-fast-sistemas-construtivos-2.webp",
          type: "Perfiles de drywall",
          href: "/es/drywall/perfiles"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/drywall/perfis" />
    </>
}
