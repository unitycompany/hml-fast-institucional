"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { CurrencyDollarIcon, LightningIcon, LeafIcon, PackageIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function SteelFrameSistemasPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/icon-fast-sistemas-construtivos.svg'
      companyTitle='Fast: la solución completa en Steel Frame'
      companyDescription='Fast es referente en soluciones completas para construcción en seco y steel frame.'
      colorCompany='#d21217'
      titleBefore='Sistemas Steel Frame:'
      titleImage='/textures/glasroc.webp'
      titleAfter='la solución completa para tu obra'
      description="Integra perfiles, placas y terminaciones en un único sistema de alto rendimiento y máxima eficiencia."
      productImage="/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp"
      graficTitle="Precisión"
      graficDescription="Reducción de residuos"
      graficPercentage={95}
      advantages={[
        {
          number: 100,
          title: 'Acero normalizado',
          description: 'Acero certificado para garantizar seguridad estructural.'
        },
        {
          number: 75,
          title: 'Más ligereza',
          description: 'Sistema 75% más liviano que la construcción convencional.'
        }
      ]}
    />
    <SistemaExplicado rota="/steel-frame/sistemas" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para sistemas Steel Frame"
      imageProductFixed="/products/placa-glasroc.webp"
      badgeProductFixed="Terminación"
      titleProductFixed="Placa Glasroc X"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/placa-glasroc-12.5-1.20-x-2.40-placo"
      descriptionProductFixed="Placa de yeso resistente a la humedad, ideal para sistemas de paredes y cielorrasos en steel frame."
      colorCompany="#d21217"
      carouselItems={[
        {
          id: 1,
          productId: 'malha-grx',
          imageProduct: '/products/malha-grx.webp',
          nameProduct: 'Malla GRX',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-junta-de-dilatacao-vertical-grx-placo-25-m',
          textBadge: 'Refuerzo estructural',
          descriptionProduct: 'Malla de fibra de vidrio para reforzar juntas y fisuras en sistemas steel frame.'
        },
        {
          id: 2,
          productId: 'malha-grx-para-juntas',
          imageProduct: '/products/malha-grx-para-juntas.webp',
          nameProduct: 'Malla GRX para juntas',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-junta-de-dilatacao-vertical-grx-placo-25-m',
          textBadge: 'Refuerzo de juntas',
          descriptionProduct: 'Malla de fibra de vidrio específica para reforzar juntas en sistemas steel frame.'
        },
        {
          id: 3,
          productId: 'basecoat',
          imageProduct: '/products/basecoat.webp',
          nameProduct: 'Basecoat Junta Rápida',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-basecoat-glasroc-grx-20-kg-placo',
          textBadge: 'Terminación',
          descriptionProduct: 'Masilla de terminación para juntas, con terminación lisa y resistente en sistemas steel frame.'
        },
        {
          id: 4,
          productId: 'primer',
          imageProduct: '/products/primer.webp',
          nameProduct: 'Primer de preparación',
          textBadge: 'Preparación de superficies',
          descriptionProduct: 'Primer para preparar superficies antes de aplicar terminaciones en sistemas steel frame.'
        },
        {
          id: 5,
          productId: 'delimitador-de-juntas',
          imageProduct: '/products/delimitador-de-juntas.webp',
          nameProduct: 'Delimitador de juntas',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/cordao-delimitador-cimenticio-brasilit-100-m',
          textBadge: 'Organización de obra',
          descriptionProduct: 'Cinta adhesiva para delimitar juntas y organizar la obra en sistemas steel frame.'
        },
        {
          id: 6,
          productId: 'perfil-steel-frame',
          imageProduct: '/products/perfil-de-steel-frame.webp',
          nameProduct: 'Perfil Steel Frame',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil metálico galvanizado utilizado como estructura principal en sistemas steel frame.'
        },
        {
          id: 7,
          productId: 'malha-grx-para-juntas',
          imageProduct: '/products/malha-grx-para-juntas.webp',
          nameProduct: 'Malla GRX para juntas',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-junta-de-dilatacao-vertical-grx-placo-25-m',
          textBadge: 'Refuerzo de juntas',
          descriptionProduct: 'Malla de fibra de vidrio específica para reforzar juntas en sistemas steel frame.'
        },
        {
          id: 8,
          productId: 'tyvek',
          imageProduct: '/products/tyvek.webp',
          nameProduct: 'Tyvek HomeWrap',
          textBadge: 'Barrera de vapor',
          descriptionProduct: 'Membrana de protección contra la humedad y el viento en sistemas steel frame.'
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
          alt: 'Sistema completo de steel frame'
        },
        {
          id: 2,
          image: '/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-2.webp',
          alt: 'Integración de sistemas'
        },
        {
          id: 3,
          image: '/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp',
          alt: 'Montaje de sistema de steel frame'
        },
        {
          id: 4,
          image: '/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-4.webp',
          alt: 'Sistema terminado'
        },
      ]}
      title="Tecnología aliada al rendimiento"
      benefits={[
        {
          id: 1,
          icon: CurrencyDollarIcon,
          title: 'Ganancia en tiempo récord',
          description: 'Acorta el tiempo de obra hasta 3 veces y empieza a facturar meses antes que con la construcción común.'
        },
        {
          id: 2,
          icon: LightningIcon,
          title: 'Cronograma blindado',
          description: 'Sabrás exactamente cuándo tendrás la llave en la mano, sin las demoras crónicas de la construcción común.'
        },
        {
          id: 3,
          icon: LeafIcon,
          title: 'Obra sin escombros',
          description: 'Elimina el desperdicio con materiales calculados para tu montaje exacto.'
        },
        {
          id: 4,
          icon: PackageIcon,
          title: 'Logística sincronizada',
          description: 'Recibe todo de una vez y evita que la obra se detenga por falta de componentes.'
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
      description="Conoce proyectos que utilizaron sistemas integrados Steel Frame."
      items={[
        {
          image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-1.webp",
          type: "Sistemas Steel Frame",
          href: "/es/steel-frame/sistemas"
        },
        {
          image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-2.webp",
          type: "Sistemas Steel Frame",
          href: "/es/steel-frame/sistemas"
        },
        {
          image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-3.webp",
          type: "Sistemas Steel Frame",
          href: "/es/steel-frame/sistemas"
        },
        {
          image: "/products/cenario-de-sistemas-de-steel-frame-da-fast-sistemas-construtivos-4.webp",
          type: "Sistemas Steel Frame",
          href: "/es/steel-frame/sistemas"
        },
        {
          image: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp",
          type: "Sistemas Steel Frame",
          href: "/es/steel-frame/sistemas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3 .webp",
          type: "Sistemas Steel Frame",
          href: "/es/steel-frame/sistemas"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/steel-frame/sistemas" />
    </>
}
