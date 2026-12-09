"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { ClockIcon, PuzzlePieceIcon, ShieldCheckIcon, PackageIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function DrywallComplementosPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle='Placo: Socia Oficial de Fast'
      companyDescription='Placo Saint-Gobain es líder mundial en soluciones de drywall y construcción en seco.'
      colorCompany='#005EB7'
      titleBefore='Complementos de drywall:'
      titleImage='/textures/placa-osb.webp'
      titleAfter='el secreto de la terminación profesional'
      description="Garantiza la durabilidad y la perfección técnica de tu obra con accesorios de alto rendimiento que eliminan fallas y retrabajos."
      productImage="/others/cenario-complemento-de-drywall-fast-sistemas-construtivos.webp"
      graficTitle="Precisión"
      graficDescription="Terminación perfecta"
      graficPercentage={100}
      advantages={[
        {
          number: 95,
          title: 'Más calidad',
          description: 'Complementos que garantizan una terminación de alto nivel y un resultado profesional.'
        },
        {
          number: 100,
          title: 'Sistema completo',
          description: 'Encuentra todos los artículos necesarios para garantizar el máximo rendimiento de tu obra.'
        }
      ]}
    />
    <SistemaExplicado rota="/drywall/complementos" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para complementos de drywall"
      imageProductFixed="/products/massa-de-drywall.webp"
      badgeProductFixed="Terminación"
      titleProductFixed="Masilla para drywall"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg"
      descriptionProductFixed="Masilla especial para el tratamiento de juntas, que brinda una terminación lisa y uniforme."
      colorCompany="#005EB7"
      carouselItems={[
        {
          id: 1,
          productId: 'fita-telada',
          imageProduct: '/products/fita-telada.webp',
          nameProduct: 'Cinta de malla',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/fita-telada-drywall-ourofix-90-m-azul',
          textBadge: 'Juntas',
          descriptionProduct: 'Cinta de papel o fibra para el refuerzo de juntas.'
        },
        {
          id: 2,
          productId: 'bucha-de-vedacao',
          imageProduct: '/products/bucha-de-vedacao.webp',
          nameProduct: 'Taco de sellado',
          textBadge: 'Fijación',
          descriptionProduct: 'Taco para la fijación segura de objetos en paredes de drywall.'
        },
        {
          id: 3,
          productId: 'placa-osb',
          imageProduct: '/products/placa-osb.webp',
          nameProduct: 'Placa OSB',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/osb-home-plus-95-mm-lp-1.20-x-2.40-m',
          textBadge: 'Refuerzo',
          descriptionProduct: 'Placa de madera orientada para refuerzo estructural.'
        },
        {
          id: 4,
          productId: 'banda-acustica',
          imageProduct: '/products/banda-acustica.webp',
          nameProduct: 'Banda acústica',
          textBadge: 'Aislamiento',
          descriptionProduct: 'Cinta de espuma para aislamiento acústico en perfiles.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="drywall" slot="after-products" />
    <LibraryHighlight topic="drywall" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/massa-de-drywall.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-complemento-drywall-fast-sistemas-construtivos-1.webp',
          alt: 'Aplicación de masilla en drywall'
        },
        {
          id: 2,
          image: '/products/cenario-complemento-drywall-fast-sistemas-construtivos-2.webp',
          alt: 'Fijación con tornillos'
        },
        {
          id: 3,
          image: '/products/cenario-complemento-drywall-fast-sistemas-construtivos-3.webp',
          alt: 'Instalación de cantonera'
        },
        {
          id: 4,
          image: '/products/cenario-complemento-drywall-fast-sistemas-construtivos-4.webp',
          alt: 'Terminación final de drywall'
        },
      ]}
      title="Tecnología aliada al rendimiento"
      benefits={[
        {
          id: 1,
          icon: ClockIcon,
          title: 'Instalación acelerada',
          description: 'Optimiza el proceso de montaje con accesorios desarrollados para facilitar la aplicación y ganar velocidad en la obra.'
        },
        {
          id: 2,
          icon: PuzzlePieceIcon,
          title: 'Resultado sin retoques',
          description: 'Elimina costos de posobra y retrabajos con masillas y cintas de alto rendimiento que garantizan juntas perfectamente lisas.'
        },
        {
          id: 3,
          icon: ShieldCheckIcon,
          title: 'Rendimiento blindado',
          description: 'Protege tu inversión con el sistema integrado que garantiza el sellado acústico y la durabilidad total de la estructura.'
        },
        {
          id: 4,
          icon: PackageIcon,
          title: 'Logística sincronizada',
          description: 'Recibe el sistema completo de una sola vez y evita paradas innecesarias por falta de componentes esenciales.'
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
      title="Complementos de drywall"
      description="Conoce la aplicación de los complementos de drywall en proyectos reales."
      items={[
        {
          image: "/products/cenario-complemento-drywall-fast-sistemas-construtivos-1.webp",
          type: "Complementos de drywall",
          href: "/es/drywall/complementos"
        },
        {
          image: "/products/cenario-complemento-drywall-fast-sistemas-construtivos-2.webp",
          type: "Complementos de drywall",
          href: "/es/drywall/complementos"
        },
        {
          image: "/products/cenario-complemento-drywall-fast-sistemas-construtivos-3.webp",
          type: "Complementos de drywall",
          href: "/es/drywall/complementos"
        },
        {
          image: "/products/cenario-complemento-drywall-fast-sistemas-construtivos-4.webp",
          type: "Complementos de drywall",
          href: "/es/drywall/complementos"
        },
        {
          image: "/products/cenario-parade-de-drywall-4.webp",
          type: "Complementos de drywall",
          href: "/es/drywall/complementos"
        },
        {
          image: "/products/cenario-parade-de-drywall-2.webp",
          type: "Complementos de drywall",
          href: "/es/drywall/complementos"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/drywall/complementos" />
    </>
}
