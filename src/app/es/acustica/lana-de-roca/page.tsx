"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon, FireIcon, ThermometerIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function LaDeRochaPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/icon-fast-sistemas-construtivos.svg'
      companyTitle='Gesla: Proveedor Oficial de Fast.'
      companyDescription='Fast es referente en soluciones de aislamiento térmico y acústico con lana de roca.'
      colorCompany='#d40511'
      titleBefore='Blindaje de alto nivel:'
      titleImage='/textures/la-de-rocha.webp'
      titleAfter='el escudo que protege tu obra contra todo.'
      description="Obtén lo máximo en seguridad contra incendios y el silencio absoluto que solo la alta densidad de la lana de roca brinda a proyectos de alto nivel."
      productImage="/others/parede-de-la-de-rocha-fast-sistemas-construtivos.webp"
      graficTitle="Seguridad extrema"
      graficDescription="Incombustible"
      graficPercentage={100}
      advantages={[
        {
          number: 100,
          title: 'Más protección',
          description: 'La lana de roca soporta más de 1000°C sin derretirse y crea una barrera de fuego definitiva para proteger tu patrimonio.'
        },
        {
          number: 95,
          title: 'Más silencio',
          description: 'Con NRC de hasta 0.95, eliminas ruidos fuertes y garantizas la paz absoluta que el alto nivel exige en la obra.'
        }
      ]}
    />
    <SistemaExplicado rota="/acustica/la-de-rocha" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para lana de roca"
      imageProductFixed="/products/la-de-rocha.webp"
      badgeProductFixed="Producto principal"
      titleProductFixed="Lana de roca"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/la-de-rocha-32-kg-50-mm-4.32-m2-la-rocha-pl-6"
      descriptionProductFixed="Aislante mineral fabricado a partir de rocas volcánicas, con máxima resistencia al fuego."
      colorCompany="#d40511"
      carouselItems={[
        {
          id: 1,
          productId: 'placa-rf-drywall',
          imageProduct: '/products/placa-rf.webp',
          nameProduct: 'Placa RF (resistente al fuego)',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-rf-13-1.80-m-placo',
          textBadge: 'Protección contra el fuego',
          descriptionProduct: 'Placa de yeso con núcleo reforzado para áreas que exigen resistencia al fuego.'
        },
        {
          id: 2,
          productId: 'montante-drywall-rocha',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Montante para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil metálico para estructurar paredes con lana de roca.'
        },
        {
          id: 3,
          productId: 'guia-drywall-rocha',
          imageProduct: '/products/guia-drywall.webp',
          nameProduct: 'Guía para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-drywall-g70-3.00-m',
          textBadge: 'Base estructural',
          descriptionProduct: 'Perfil horizontal para fijación en piso y techo.'
        },
        {
          id: 4,
          productId: 'massa-drywall-rocha',
          imageProduct: '/products/massa-de-drywall.webp',
          nameProduct: 'Masilla para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg',
          textBadge: 'Terminación',
          descriptionProduct: 'Masilla para el tratamiento de juntas y la terminación final.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="acoustic" slot="after-products" />
    <LibraryHighlight topic="acoustic" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/la-de-rocha.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-la-de-rocha-fast-sistemas-construtivos-1.webp',
          alt: 'Lana de roca en pared cortafuego'
        },
        {
          id: 2,
          image: '/products/cenario-la-de-rocha-fast-sistemas-construtivos-2.webp',
          alt: 'Aplicación industrial de lana de roca'
        },
        {
          id: 3,
          image: '/products/cenario-la-de-rocha-fast-sistemas-construtivos-3.webp',
          alt: 'Aislamiento con lana de roca'
        },
        {
          id: 4,
          image: '/products/cenario-la-de-rocha-fast-sistemas-construtivos-4.webp',
          alt: 'Protección térmica con lana de roca'
        },
      ]}
      title="Descubre las ventajas de la lana de roca"
      benefits={[
        {
          id: 1,
          icon: ShieldCheckIcon,
          title: 'Estructura imbatible.',
          description: 'Una obra que no envejece. La roca no se pudre y blinda tus paredes contra el moho, garantizando salud e integridad por décadas.'
        },
        {
          id: 2,
          icon: FireIcon,
          title: 'Fortaleza contra el fuego.',
          description: 'Protege lo que importa con la barrera de roca que ignora 1000°C y blinda tu patrimonio contra incendios.'
        },
        {
          id: 3,
          icon: SpeakerSimpleSlashIcon,
          title: 'Paz innegociable.',
          description: 'Bloquea el 95% de los ruidos externos y garantiza el silencio absoluto. Transforma tu casa en el santuario de tranquilidad que mereces.'
        },
        {
          id: 4,
          icon: ThermometerIcon,
          title: 'Refugio térmico.',
          description: 'Toma el control total de la temperatura. Mantén tu casa fresca todo el año y reduce drásticamente los costos de aire acondicionado.'
        },
      ]}
      colorCompany="#d40511"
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
      title="Acústica con lana de roca"
      description="Conoce proyectos con lana de roca ejecutados por Fast Sistemas."
      items={[
        {
          image: "/products/cenario-la-de-rocha-fast-sistemas-construtivos-1.webp",
          type: "Lana de roca",
          href: "/es/acustica/lana-de-roca"
        },
        {
          image: "/products/cenario-la-de-rocha-fast-sistemas-construtivos-2.webp",
          type: "Lana de roca",
          href: "/es/acustica/lana-de-roca"
        },
        {
          image: "/products/cenario-la-de-rocha-fast-sistemas-construtivos-3.webp",
          type: "Lana de roca",
          href: "/es/acustica/lana-de-roca"
        },
        {
          image: "/products/cenario-la-de-rocha-fast-sistemas-construtivos-4.webp",
          type: "Lana de roca",
          href: "/es/acustica/lana-de-roca"
        },
        {
          image: "/others/parede-de-la-de-rocha-fast-sistemas-construtivos.webp",
          type: "Lana de roca",
          href: "/es/acustica/lana-de-roca"
        },
        {
          image: "/others/parede-de-la-de-rocha-fast-sistemas-construtivos-3.webp",
          type: "Lana de roca",
          href: "/es/acustica/lana-de-roca"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/acustica/la-de-rocha" />
    </>
}
