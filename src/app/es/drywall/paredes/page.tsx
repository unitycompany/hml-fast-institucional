"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PaintBrushIcon, LeafIcon, FireIcon, ClockIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function DrywallParedesPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle='Placo: Socia Oficial de Fast.'
      companyDescription='Placo Saint-Gobain es líder mundial en soluciones de drywall y construcción en seco.'
      colorCompany='#005EB7'
      titleBefore='Paredes de drywall:'
      titleImage='/textures/parede-de-drywall.webp'
      titleAfter='versatilidad con rendimiento superior'
      description="Crea ambientes inteligentes con rapidez, terminación impecable y el aislamiento de alta eficiencia que tu obra exige."
      productImage="/others/cenario-com-parede-de-drywall-fast-sistemas-construtivos.webp"
      graficTitle="Limpieza"
      graficDescription="Menos escombros"
      graficPercentage={95}
      advantages={[
        {
          number: 75,
          title: 'Más agilidad',
          description: 'Montaje hasta 75% más rápido que la mampostería tradicional.'
        },
        {
          number: 60,
          title: 'Más aislamiento',
          description: 'Reducción de ruidos hasta 60% superior a las paredes comunes.'
        }
      ]}
    />
    <SistemaExplicado rota="/drywall/paredes" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para paredes de drywall"
      imageProductFixed="/products/placa-de-drywall.webp"
      badgeProductFixed="Placa principal"
      titleProductFixed="Placa de yeso Standard"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/placa-st-13-0.60-m-x-2.00-m-placo"
      descriptionProductFixed="Placa de yeso para paredes interiores en ambientes secos, base del sistema drywall."
      colorCompany="#005EB7"
      carouselItems={[
        {
          id: 1,
          productId: 'montante-drywall',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Montante para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
          textBadge: 'Estructura vertical',
          descriptionProduct: 'Perfil metálico vertical que forma la estructura de las paredes.'
        },
        {
          id: 2,
          productId: 'guia-drywall',
          imageProduct: '/products/guia-drywall.webp',
          nameProduct: 'Guía para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-drywall-g70-3.00-m',
          textBadge: 'Estructura horizontal',
          descriptionProduct: 'Perfil metálico horizontal para fijación en piso y techo.'
        },
        {
          id: 3,
          productId: 'la-de-vidro',
          imageProduct: '/products/la-de-vidro.webp',
          nameProduct: 'Lana de vidrio',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m',
          textBadge: 'Aislamiento',
          descriptionProduct: 'Aislante termoacústico para el relleno de las paredes.'
        },
        {
          id: 4,
          productId: 'la-de-rocha',
          imageProduct: '/products/la-de-rocha.webp',
          nameProduct: 'Lana de roca',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/la-de-rocha-32-kg-50-mm-4.32-m2-la-rocha-pl-6',
          textBadge: 'Aislamiento',
          descriptionProduct: 'Aislante termoacústico para el relleno de las paredes.'
        },
        {
          id: 5,
          productId: 'placa-rf',
          imageProduct: '/products/placa-rf.webp',
          nameProduct: 'Placa RF',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-rf-13-1.80-m-placo',
          textBadge: 'Resistencia al fuego',
          descriptionProduct: 'Ideal para aumentar la resistencia al fuego de las paredes.'
        },
        {
          id: 6,
          productId: 'placa-ru',
          imageProduct: '/products/placa-ru.webp',
          nameProduct: 'Placa RU',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-ru-13-1.80-m-placo',
          textBadge: 'Resistencia a la humedad',
          descriptionProduct: 'Ideal para áreas húmedas, con resistencia a la humedad.'
        },
        {
          id: 7,
          productId: 'parafuso-metal-metal',
          imageProduct: '/products/parafuso-metal-metal.webp',
          nameProduct: 'Tornillo metal-metal',
          textBadge: 'Fijación',
          descriptionProduct: 'Tornillo específico para fijación en estructuras metálicas.'
        },
        {
          id: 8,
          productId: 'banda-acustica',
          imageProduct: '/products/banda-acustica.webp',
          nameProduct: 'Banda acústica',
          textBadge: 'Aislamiento',
          descriptionProduct: 'Ideal para reducir la transmisión de ruidos entre ambientes.'
        },
        {
          id: 9,
          productId: 'fita-papel',
          imageProduct: '/products/fita-de-papel.webp',
          nameProduct: 'Cinta de papel',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/fita-de-papel-para-junta-drywall-150m-placo',
          textBadge: 'Terminación',
          descriptionProduct: 'Cinta utilizada para la terminación y el refuerzo de las juntas entre placas.'
        },
        {
          id: 10,
          productId: 'massa-drywall',
          imageProduct: '/products/massa-de-drywall.webp',
          nameProduct: 'Masilla para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg',
          textBadge: 'Terminación',
          descriptionProduct: 'Masilla utilizada para la terminación y la nivelación de las juntas entre placas.'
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
          alt: 'Pared de drywall en oficina'
        },
        {
          id: 2,
          image: '/products/cenario-parade-de-drywall-2.webp',
          alt: 'Divisoria de drywall residencial'
        },
        {
          id: 3,
          image: '/products/cenario-parade-de-drywall-3.webp',
          alt: 'Instalación de pared de drywall'
        },
        {
          id: 4,
          image: '/products/cenario-parade-de-drywall-4.webp',
          alt: 'Terminación de pared de drywall'
        },
      ]}
      title="Tecnología aliada al rendimiento"
      benefits={[
        {
          id: 1,
          icon: ClockIcon,
          title: 'Cronograma acelerado',
          description: 'Elimina meses de espera en la obra y pon tu inversión a rendir mucho antes de lo previsto.'
        },
        {
          id: 2,
          icon: PaintBrushIcon,
          title: 'Paredes listas para pintar',
          description: 'Elimina etapas intermedias y costos extra con una solución que ya viene lista para recibir la decoración final.'
        },
        {
          id: 3,
          icon: FireIcon,
          title: 'Resistencia blindada',
          description: 'Garantiza seguridad real con placas específicas para cada necesidad, desde resistencia al fuego hasta protección contra la humedad.'
        },
        {
          id: 4,
          icon: LeafIcon,
          title: 'Obra inteligente',
          description: 'Reduce el peso sobre la estructura y elimina los escombros con un sistema de montaje seco, limpio y preciso.'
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
      title="Paredes de drywall"
      description="Conoce proyectos con paredes de drywall ejecutados por Fast Sistemas."
      items={[
        {
          image: "/products/cenario-parade-de-drywall-1.webp",
          type: "Paredes de drywall",
          href: "/es/drywall/paredes"
        },
        {
          image: "/products/cenario-parade-de-drywall-2.webp",
          type: "Paredes de drywall",
          href: "/es/drywall/paredes"
        },
        {
          image: "/products/cenario-parade-de-drywall-3.webp",
          type: "Paredes de drywall",
          href: "/es/drywall/paredes"
        },
        {
          image: "/products/cenario-parade-de-drywall-4.webp",
          type: "Paredes de drywall",
          href: "/es/drywall/paredes"
        }
        ,
        {
          image: "/products/cenario-parade-de-drywall-5.webp",
          type: "Paredes de drywall",
          href: "/es/drywall/paredes"
        }
        ,
        {
          image: "/products/cenario-parade-de-drywall-6.webp",
          type: "Paredes de drywall",
          href: "/es/drywall/paredes"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/drywall/paredes" />
    </>
}
