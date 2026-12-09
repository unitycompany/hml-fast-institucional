"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PaintBrushIcon, WrenchIcon, ClockIcon, FireIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosAcusticosLaDeVidroPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/ecophone-icon.webp'
      companyTitle='Ecophon: Socia Oficial de Fast.'
      companyDescription='Isover Saint Gobain es líder mundial en soluciones de aislamiento térmico y acústico.'
      colorCompany='#ffce16'
      titleBefore='Terminación impecable y'
      titleImage='/textures/la-de-vidro.webp'
      titleAfter='silencio absoluto en un solo cielorraso'
      description="De la oficina al auditorio: elimina el eco y entrega ambientes silenciosos y visualmente impecables con lo más moderno en acústica."
      productImage="/others/forro-de-la-de-vidro-fast-sistemas-construtivos.webp"
      graficTitle="Aislamiento de impacto"
      graficDescription="Menos ruido"
      graficPercentage={75}
      advantages={[
        {
          number: 65,
          title: 'Menos reverberación',
          description: 'Absorción superior a la del drywall común, que elimina el eco y brinda claridad sonora real.'
        },
        {
          number: 83,
          title: 'Más reflexión de luz',
          description: 'Un cielorraso que ilumina más el ambiente y reduce el consumo de energía en iluminación artificial.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-acusticos/la-de-vidro" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para cielorrasos acústicos con lana de vidrio"
      imageProductFixed="/products/la-de-vidro.webp"
      badgeProductFixed="Material acústico"
      titleProductFixed="Lana de vidrio"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m"
      descriptionProductFixed="Aislante termoacústico de fibras de vidrio con excelente desempeño en cielorrasos."
      colorCompany="#ffce16"
      carouselItems={[
        {
          id: 1,
          productId: 'tirante-forro',
          imageProduct: '/products/tirante.webp',
          nameProduct: 'Tirante para cielorraso',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/tirante-10-50-cm',
          textBadge: 'Estructura',
          descriptionProduct: 'Accesorio metálico para sostener y nivelar el cielorraso acústico.'
        },
        {
          id: 2,
          productId: 'perfil-canaleta-forro-lv',
          imageProduct: '/products/f530.webp',
          nameProduct: 'Perfil canaleta',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-drywall-f530-3.00-m',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil metálico para estructurar el sistema de cielorraso.'
        },
        {
          id: 3,
          productId: 'perfil-t-travessa',
          imageProduct: '/products/perfil-t-travessa.webp',
          nameProduct: 'Perfil T travesaño',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil metálico para trabar y reforzar la estructura del cielorraso acústico.'
        },
        {
          id: 4,
          productId: 'presilha',
          imageProduct: '/products/presilha.webp',
          nameProduct: 'Presilla',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/presilha-de-placa-removivel',
          textBadge: 'Fijación',
          descriptionProduct: 'Accesorio para fijar los perfiles en la estructura del cielorraso acústico.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="ceilings" slot="after-products" />
    <LibraryHighlight topic="ceilings" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/la-de-vidro.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/la-de-vidro-aplicacao-1.webp',
          alt: 'Cielorraso acústico con lana de vidrio en oficina'
        },
        {
          id: 2,
          image: '/products/la-de-vidro-aplicacao-2.webp',
          alt: 'Aplicación de lana de vidrio en cielorraso'
        },
        {
          id: 3,
          image: '/products/la-de-vidro-aplicacao-3.webp',
          alt: 'Cielorraso terminado con tratamiento acústico'
        },
        {
          id: 4,
          image: '/products/la-de-vidro-aplicacao-4.webp',
          alt: 'Detalle de cielorraso acústico'
        },
      ]}
      title="Descubre las ventajas de los cielorrasos con lana de vidrio"
      benefits={[
        {
          id: 1,
          icon: PaintBrushIcon,
          title: 'Terminación que impresiona',
          description: 'Superficie limpia y sofisticada que eleva el nivel visual del ambiente. Un cielorraso que brinda belleza real y valoriza cualquier espacio.'
        },
        {
          id: 2,
          icon: WrenchIcon,
          title: 'Mantenimiento sin dolores de cabeza',
          description: 'Sistema modular con fácil acceso al plenum para reparaciones eléctricas e hidráulicas rápidas, sin romper, ensuciar ni detener la obra.'
        },
        {
          id: 3,
          icon: ClockIcon,
          title: 'Obra rápida, entrega en plazo',
          description: 'Paneles livianos y de encastre preciso que aceleran la instalación y permiten entregar el ambiente en plazo, sin retrabajo y sin escombros.'
        },
        {
          id: 4,
          icon: FireIcon,
          title: 'Blindaje total contra el fuego',
          description: 'Material incombustible que no propaga llamas, garantiza la seguridad del ambiente y cumple las exigencias técnicas de las normas de construcción.'
        },
      ]}
      colorCompany="#ffce16"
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
      title="Cielorrasos acústicos con lana de vidrio"
      description="Conoce proyectos con cielorrasos acústicos de lana de vidrio ejecutados por Fast Sistemas."
      items={[
        {
          image: "/products/la-de-vidro-aplicacao-1.webp",
          type: "Cielorraso de lana de vidrio",
          href: "/es/cielorrasos-acusticos/lana-de-vidrio"
        },
        {
          image: "/products/la-de-vidro-aplicacao-2.webp",
          type: "Cielorraso de lana de vidrio",
          href: "/es/cielorrasos-acusticos/lana-de-vidrio"
        },
        {
          image: "/products/la-de-vidro-aplicacao-3.webp",
          type: "Cielorraso de lana de vidrio",
          href: "/es/cielorrasos-acusticos/lana-de-vidrio"
        },
        {
          image: "/products/la-de-vidro-aplicacao-4.webp",
          type: "Cielorraso de lana de vidrio",
          href: "/es/cielorrasos-acusticos/lana-de-vidrio"
        },
        {
          image: "/others/la-de-vidro-banner-fast-sistemas-construtivos.webp",
          type: "Cielorraso de lana de vidrio",
          href: "/es/cielorrasos-acusticos/lana-de-vidrio"
        },
        {
          image: "/others/parede-de-la-de-vidro-fast-sistemas-construtivos.webp",
          type: "Cielorraso de lana de vidrio",
          href: "/es/cielorrasos-acusticos/lana-de-vidrio"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-acusticos/la-de-vidro" />
    </>
}
