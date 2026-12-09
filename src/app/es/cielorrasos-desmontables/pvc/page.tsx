"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { DropSlashIcon, BroomIcon, ShieldCheckIcon, ClockIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosPvcPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/novaforma.svg'
      companyTitle='Novaforma: Socia Oficial de Fast.'
      companyDescription='Trabajamos con los mejores fabricantes de cielorrasos de PVC del mercado.'
      colorCompany='#002D63'
      titleBefore='El cielorraso que no se mancha,'
      titleImage='/textures/forro-de-pvc.webp'
      titleAfter='no se pudre y no da trabajo.'
      description="Versátil y sin complicaciones: no absorbe humedad, no genera moho, resiste al fuego y además es inmune a los insectos. De lo residencial a lo industrial."
      productImage="/others/forro-pvc-banner-fast-sistemas-construtivos.webp"
      graficTitle="Practicidad"
      graficDescription="Sin pintura ni tratamiento"
      graficPercentage={100}
      advantages={[
        {
          number: 100,
          title: 'A prueba de humedad',
          description: 'Termoplástico no poroso que bloquea la humedad e impide la proliferación de hongos.'
        },
        {
          number: 100,
          title: 'Libre de plagas',
          description: 'Sin celulosa en la composición, no hay sustrato para que se instalen termitas ni otras plagas.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-removiveis/pvc" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para cielorrasos de PVC"
      imageProductFixed="/products/forro-de-pvc.webp"
      badgeProductFixed="Cierre modulado"
      titleProductFixed="Tablillas de cielorraso de PVC"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/pvc-regua-200-x-7-mm-branca-3.50-m-07-m2"
      descriptionProductFixed="Tablillas de PVC con encastre macho-hembra para una instalación práctica y una terminación perfecta."
      colorCompany="#002D63"
      colorContrastCompany="#ffffff"
      carouselItems={[
        {
          id: 1,
          productId: 'perfil-principal-t-clicado-pvc',
          imageProduct: '/products/perfil-t-principal.webp',
          nameProduct: "Perfil principal T de encastre",
          textBadge: 'Estructura primaria',
          descriptionProduct: 'Perfiles de acero galvanizado que cruzan el ambiente y soportan el peso del sistema.'
        },
        {
          id: 2,
          productId: 'perfil-travessa-t-clicado-pvc',
          imageProduct: '/products/perfil-t-travessa.webp',
          nameProduct: 'Perfil travesaño T de encastre',
          textBadge: 'Estructura secundaria',
          descriptionProduct: 'Perfiles que encajan en los principales, donde se apoyarán las placas.'
        },
        {
          id: 3,
          productId: 'perfil-cantoneira-l-pvc',
          imageProduct: '/products/perfil-cantoneira-l.webp',
          nameProduct: 'Perfil cantonera en L',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/cantoneira-removivel-branca-3.00-m',
          textBadge: 'Terminación lateral',
          descriptionProduct: 'Perfil de terminación para bordes y esquinas del cielorraso de PVC.'
        },
        {
          id: 4,
          productId: 'arame-galvanizado-pvc',
          imageProduct: '/products/arame.webp',
          nameProduct: 'Alambre galvanizado',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/arame-galvanizado-18-rolo-1-kg',
          textBadge: 'Sustentación',
          descriptionProduct: 'Sistema de suspensión que sujeta los perfiles "T" al techo.'
        },
        {
          id: 5,
          productId: 'luminaria-modular-led-pvc',
          imageProduct: '/products/painel-led.webp',
          nameProduct: 'Luminaria modular (LED)',
          textBadge: 'Iluminación integrada',
          descriptionProduct: 'Panel LED empotrado para integrar con el cielorraso de PVC.'
        },
        {
          id: 6,
          productId: 'presilha-pvc',
          imageProduct: '/products/presilha.webp',
          nameProduct: 'Presilla para cielorraso de PVC',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/presilha-de-placa-removivel',
          textBadge: 'Fijación',
          descriptionProduct: 'Pieza utilizada para fijar los perfiles en el cielorraso de PVC.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="ceilings" slot="after-products" />
    <LibraryHighlight topic="ceilings" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/forro-de-pvc.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-1.webp',
          alt: 'Cielorraso de PVC en baño'
        },
        {
          id: 2,
          image: '/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-2.webp',
          alt: 'Cielorraso de PVC en cocina'
        },
        {
          id: 3,
          image: '/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-3.webp',
          alt: 'Cielorraso de PVC en lavadero'
        },
        {
          id: 4,
          image: '/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-4.webp',
          alt: 'Cielorraso de PVC en balcón'
        },
      ]}
      title="Descubre las ventajas de los cielorrasos de PVC"
      benefits={[
        {
          id: 1,
          icon: DropSlashIcon,
          title: 'Inmune al agua y al moho',
          description: 'Material termoplástico que no absorbe agua: sin humedad que penetre ni condiciones para moho o deterioro, incluso en áreas mojadas.'
        },
        {
          id: 2,
          icon: BroomIcon,
          title: 'Limpieza en segundos',
          description: 'Superficie lisa que no deja penetrar la suciedad: grasa, polvo y hollín salen con un paño húmedo, sin productos y sin esfuerzo.'
        },
        {
          id: 3,
          icon: ShieldCheckIcon,
          title: 'Cero plagas, cero problemas',
          description: 'Sin fibra orgánica en la composición, no hay nada que las termitas y otras plagas puedan atacar: el problema simplemente no existe.'
        },
        {
          id: 4,
          icon: ClockIcon,
          title: 'Se instala rápido, se cambia fácil',
          description: 'Sistema macho-hembra sin adhesivo ni mortero: paneles desmontables de forma independiente sin comprometer la estructura del conjunto.'
        },
      ]}
      colorCompany="#002D63"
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
      title="Cielorrasos de PVC"
      description="Conoce proyectos con cielorrasos de PVC."
      items={[
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-1.webp",
          type: "Cielorraso de PVC",
          href: "/es/cielorrasos-desmontables/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-2.webp",
          type: "Cielorraso de PVC",
          href: "/es/cielorrasos-desmontables/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-3.webp",
          type: "Cielorraso de PVC",
          href: "/es/cielorrasos-desmontables/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-4.webp",
          type: "Cielorraso de PVC",
          href: "/es/cielorrasos-desmontables/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-5.webp",
          type: "Cielorraso de PVC",
          href: "/es/cielorrasos-desmontables/pvc"
        },
        {
          image: "/products/exemplo-forro-de-pvc-fast-sistemas-construtivos-6.webp",
          type: "Cielorraso de PVC",
          href: "/es/cielorrasos-desmontables/pvc"
        },
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-removiveis/pvc" />
    </>
}
