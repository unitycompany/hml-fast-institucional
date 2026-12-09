"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { CurrencyDollarIcon, PaintBrushIcon, ClockIcon, WrenchIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosAcusticosDrywallPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle='Placo: Socia Oficial de Fast.'
      companyDescription='Placo Saint-Gobain es líder mundial en soluciones de drywall y construcción en seco.'
      colorCompany='#005EB8'
      titleBefore='Confort acústico de'
      titleImage='/textures/forro-drywall.webp'
      titleAfter='alto nivel sin pesar en el presupuesto'
      description="De lo residencial a lo corporativo: formas, curvas y terminaciones únicas con rendimiento sonoro real sin comprometer el presupuesto."
      productImage="/others/cenario-com-uso-de-forros-acusticos-de-drywall-fast-sistemas-construtivos.webp"
      graficTitle="Eficiencia"
      graficDescription="Más rápido"
      graficPercentage={75}
      advantages={[
        {
          number: 80,
          title: 'Más absorción',
          description: 'Rendimiento acústico real que elimina el eco y garantiza confort sonoro en cualquier ambiente.'
        },
        {
          number: 100,
          title: 'Más libertad',
          description: 'Crea curvas, formas y recortes que otros cielorrasos no permiten, con terminación continua y sin límites de diseño.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-acusticos/drywall" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para cielorrasos acústicos de drywall"
      imageProductFixed="/products/forro-perfurado.webp"
      badgeProductFixed="Placa acústica"
      titleProductFixed="Placa de cielorraso acústico"
      descriptionProductFixed="Placa de yeso perforada para cielorrasos acústicos, con alto rendimiento en la reducción de ruidos."
      colorCompany="#005EB8"
      carouselItems={[
        {
          id: 1,
          productId: 'la-de-vidro-forro',
          imageProduct: '/products/la-de-vidro.webp',
          nameProduct: 'Lana de vidrio',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m',
          textBadge: 'Absorción',
          descriptionProduct: 'Manta aislante para potenciar la absorción acústica.'
        },
        {
          id: 2,
          productId: 'perfil-canaleta-forro',
          imageProduct: '/products/f530.webp',
          nameProduct: 'Perfil canaleta',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-drywall-f530-3.00-m',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil metálico para estructurar el cielorraso.'
        },
        {
          id: 3,
          productId: 'tirante-forro',
          imageProduct: '/products/tirante.webp',
          nameProduct: 'Tirante para cielorraso',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/tirante-10-50-cm',
          textBadge: 'Estructura',
          descriptionProduct: 'Accesorio metálico para sostener y nivelar el cielorraso acústico.'
        },
        {
          id: 4,
          productId: 'suporte-nivelador',
          imageProduct: '/products/suporte-nivelador.webp',
          nameProduct: 'Soporte nivelador',
          textBadge: 'Terminación',
          descriptionProduct: 'Accesorio para la nivelación y la terminación del cielorraso acústico.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="ceilings" slot="after-products" />
    <LibraryHighlight topic="ceilings" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/forro-perfurado.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos.webp',
          alt: 'Cielorraso acústico de drywall en oficina'
        },
        {
          id: 2,
          image: '/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-2.webp',
          alt: 'Cielorraso acústico en auditorio'
        },
        {
          id: 3,
          image: '/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-3.webp',
          alt: 'Detalle de cielorraso acústico'
        },
        {
          id: 4,
          image: '/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-4.webp',
          alt: 'Cielorraso acústico en sala de reuniones'
        },
      ]}
      title="Descubre las ventajas de los cielorrasos acústicos de drywall"
      benefits={[
        {
          id: 1,
          icon: CurrencyDollarIcon,
          title: 'El mejor negocio de tu obra',
          description: 'Rendimiento acústico real con la menor inversión por metro cuadrado, sin renunciar a la terminación ni a la calidad técnica del proyecto.'
        },
        {
          id: 2,
          icon: PaintBrushIcon,
          title: 'Formas que otros no logran',
          description: 'Crea curvas, recortes y formas que la mampostería y los cielorrasos modulares no pueden lograr, con terminación continua y sin límites.'
        },
        {
          id: 3,
          icon: ClockIcon,
          title: 'Entrega antes del plazo',
          description: 'Instalación hasta 4 veces más rápida que la mampostería, sin escombros y sin etapas innecesarias, que libera el ambiente en mucho menos tiempo.'
        },
        {
          id: 4,
          icon: WrenchIcon,
          title: 'Mantenimiento que no detiene la obra',
          description: 'Intervenciones puntuales que corrigen cualquier problema sin rehacer todo el cielorraso, con ahorro de tiempo y dinero en el mantenimiento.'
        },
      ]}
      colorCompany="#005EB8"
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
      title="Cielorrasos acústicos de drywall"
      description="Conoce proyectos con cielorrasos acústicos de drywall ejecutados por Fast Sistemas."
      items={[
        {
          image: "/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos.webp",
          type: "Cielorraso acústico de drywall",
          href: "/es/cielorrasos-acusticos/drywall"
        },
        {
          image: "/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-2.webp",
          type: "Cielorraso acústico de drywall",
          href: "/es/cielorrasos-acusticos/drywall"
        },
        {
          image: "/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-3.webp",
          type: "Cielorraso acústico de drywall",
          href: "/es/cielorrasos-acusticos/drywall"
        },
        {
          image: "/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-4.webp",
          type: "Cielorraso acústico de drywall",
          href: "/es/cielorrasos-acusticos/drywall"
        },
        {
          image: "/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp",
          type: "Cielorraso acústico de drywall",
          href: "/es/cielorrasos-acusticos/drywall"
        },
        {
          image: "/others/cenario-com-uso-de-forros-de-drywall-fast-sistemas-construtivos.webp",
          type: "Cielorraso acústico de drywall",
          href: "/es/cielorrasos-acusticos/drywall"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-acusticos/drywall" />
    </>
}
