"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { ShieldCheckIcon, DropSlashIcon, LightningIcon, BuildingsIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosAcusticosMineralPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/icon-fast-sistemas-construtivos.svg'
      companyTitle='Fast Sistemas: Referente en Construcción Liviana'
      companyDescription='Oficinas, hospitales y grandes proyectos: estructura rígida que no se deforma y preserva el nivel visual por mucho más tiempo.'
      colorCompany='#d21217'
      titleBefore='Presentación perfecta que'
      titleImage='/textures/forro-mineral.webp'
      titleAfter='resiste al tiempo y a la humedad'
      description="Los cielorrasos minerales son ideales para oficinas, hospitales y ambientes que exigen alto desempeño acústico."
      productImage="/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp"
      graficTitle="Ambiente saludable"
      graficDescription="Hipoalergénico"
      graficPercentage={100}
      advantages={[
        {
          number: 95,
          title: 'Más resistencia',
          description: 'Mantiene la rigidez y el nivel visual intactos incluso en ambientes con alta humedad.'
        },
        {
          number: 50,
          title: 'Más durabilidad',
          description: 'Garantiza el doble de vida útil de un cielorraso de yeso común sin perder su aspecto.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-acusticos/mineral" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para cielorrasos acústicos minerales"
      imageProductFixed="/products/forro-mineral.webp"
      badgeProductFixed="Placa acústica"
      titleProductFixed="Placa de cielorraso mineral"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/forro-de-fibra-mineral-owa-sinfonia-humancare-t24-625-x-625-x-15-mm"
      descriptionProductFixed="Placa de lana mineral con alto rendimiento acústico, ideal para ambientes corporativos."
      colorCompany="#d21217"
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
      imageProductFixed="/products/forro-mineral.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos.webp',
          alt: 'Cielorraso mineral en oficina corporativa'
        },
        {
          id: 2,
          image: '/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-2.webp',
          alt: 'Cielorraso mineral en hospital'
        },
        {
          id: 3,
          image: '/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-3.webp',
          alt: 'Instalación de cielorraso mineral'
        },
        {
          id: 4,
          image: '/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-4.webp',
          alt: 'Cielorraso mineral en sala de reuniones'
        },
      ]}
      title="Descubre las ventajas de los cielorrasos minerales"
      benefits={[
        {
          id: 1,
          icon: ShieldCheckIcon,
          title: 'El estándar que exige la salud',
          description: 'Material hipoalergénico y atóxico aprobado para hospitales, clínicas y ambientes donde la salud y el bienestar de los ocupantes son prioridad.'
        },
        {
          id: 2,
          icon: DropSlashIcon,
          title: 'Resistente donde otros ceden',
          description: 'Mantiene la forma y el nivel visual incluso en ambientes con hasta 95% de humedad, sin deformaciones, sin reemplazos y sin costo extra.'
        },
        {
          id: 3,
          icon: LightningIcon,
          title: 'Se instala rápido, se accede fácil',
          description: 'Paneles modulares que encajan con agilidad y permiten acceso inmediato al plenum para reparaciones sin romper ni ensuciar el ambiente.'
        },
        {
          id: 4,
          icon: BuildingsIcon,
          title: 'Estándar corporativo global',
          description: 'Superficie rígida con terminación limpia y uniforme que eleva el nivel estético de oficinas, hoteles y grandes emprendimientos.'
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
      title="Cielorrasos acústicos minerales"
      description="Conoce proyectos con cielorrasos minerales ejecutados por Fast Sistemas."
      items={[
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos.webp",
          type: "Cielorraso mineral",
          href: "/es/cielorrasos-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-2.webp",
          type: "Cielorraso mineral",
          href: "/es/cielorrasos-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-3.webp",
          type: "Cielorraso mineral",
          href: "/es/cielorrasos-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-4.webp",
          type: "Cielorraso mineral",
          href: "/es/cielorrasos-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-5.webp",
          type: "Cielorraso mineral",
          href: "/es/cielorrasos-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-6.webp",
          type: "Cielorraso mineral",
          href: "/es/cielorrasos-acusticos/mineral"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-acusticos/mineral" />
    </>
}
