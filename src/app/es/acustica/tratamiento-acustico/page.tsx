"use client";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon, WaveformIcon, PaintBrushIcon, ChartLineUpIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function TratamentoAcusticoPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/ecophone-icon.webp'
      companyTitle='Ecophon: Socia Oficial de Fast.'
      companyDescription='Ofrecemos soluciones completas de tratamiento acústico para diversos tipos de ambientes.'
      colorCompany='#ffca00'
      titleBefore='Confort acústico:'
      titleImage='/textures/la-de-vidro.webp'
      titleAfter='Tecnología que transforma la experiencia del ambiente'
      description="Elimina el eco y las distracciones con soluciones técnicas de aislamiento que garantizan ambientes inmersivos, silenciosos y listos para el máximo confort."
      productImage="/others/tratamento-acustico-fast-sistemas-construtivos.webp"
      graficTitle="Confort sonoro"
      graficDescription="Rendimiento"
      graficPercentage={100}
      advantages={[
        {
          number: 80,
          title: 'Más inteligibilidad',
          description: 'Control total del eco, que transforma espacios ruidosos en refugios de silencio y concentración absoluta.'
        },
        {
          number: 99,
          title: 'Precisión industrial',
          description: 'Mejora drástica en la claridad de la voz y en la calidad de la audición mediante la absorción total de la energía sonora no deseada.'
        }
      ]}
    />
    <SistemaExplicado rota="/acustica/tratamento-acustico" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para tratamiento acústico"
      imageProductFixed="/products/forro-nexacustic.webp"
      badgeProductFixed="Solución completa"
      titleProductFixed="Paneles acústicos"
      descriptionProductFixed="Paneles absorbentes y difusores para el control acústico de ambientes."
      colorCompany="#ffca00"
      carouselItems={[
        {
          id: 1,
          productId: 'la-de-vidro-tratamento',
          imageProduct: '/products/la-de-vidro.webp',
          nameProduct: 'Lana de vidrio',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m',
          textBadge: 'Absorción',
          descriptionProduct: 'Material absorbente para el relleno de paneles y paredes.'
        },
        {
          id: 2,
          productId: 'la-de-pet-tratamento',
          imageProduct: '/products/la-de-pet.webp',
          nameProduct: 'Lana de PET',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/la-de-pet-m48-120-x-250-m-060-c2-30-m',
          textBadge: 'Sostenible',
          descriptionProduct: 'Aislante acústico ecológico para tratamientos modernos.'
        },
        {
          id: 3,
          productId: 'la-de-rocha',
          imageProduct: '/products/la-de-rocha.webp',
          nameProduct: 'Lana de roca',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/la-de-rocha-32-kg-50-mm-4.32-m2-la-rocha-pl-6',
          textBadge: 'Difusión',
          descriptionProduct: 'Material difusor para el control de reflexiones sonoras.'
        },
        {
          id: 4,
          productId: 'espuma-acustica',
          imageProduct: '/products/espuma-acustica.webp',
          nameProduct: 'Espuma acústica',
          textBadge: 'Absorción puntual',
          descriptionProduct: 'Espuma para absorción en frecuencias medias y altas.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="acoustic" slot="after-products" />
    <LibraryHighlight topic="acoustic" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/forro-nexacustic.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-tratamento-acustico-fast-sistemas-construtivos-1.webp',
          alt: 'Estudio con tratamiento acústico'
        },
        {
          id: 2,
          image: '/products/cenario-tratamento-acustico-fast-sistemas-construtivos-2.webp',
          alt: 'Auditorio tratado acústicamente'
        },
        {
          id: 3,
          image: '/products/cenario-tratamento-acustico-fast-sistemas-construtivos-3.webp',
          alt: 'Sala de reuniones con paneles acústicos'
        },
        {
          id: 4,
          image: '/products/cenario-tratamento-acustico-fast-sistemas-construtivos-4.webp',
          alt: 'Home theater con tratamiento'
        },
      ]}
      title="Descubre las ventajas del tratamiento acústico"
      benefits={[
        {
          id: 1,
          icon: SpeakerSimpleSlashIcon,
          title: 'Silencio blindado',
          description: 'Elimina ruidos externos y distracciones no deseadas, y garantiza la privacidad total y la paz que exige un ambiente de alto nivel.'
        },
        {
          id: 2,
          icon: WaveformIcon,
          title: 'Claridad de voz',
          description: 'Termina con el eco que distorsiona el habla y cansa los oídos, y garantiza que cada palabra se escuche con nitidez y precisión milimétrica.'
        },
        {
          id: 3,
          icon: PaintBrushIcon,
          title: 'Diseño de alto rendimiento.',
          description: 'Integra tecnología acústica de punta a la estética de tu proyecto y valoriza el inmueble con soluciones que unen belleza y funcionalidad técnica.'
        },
        {
          id: 4,
          icon: ChartLineUpIcon,
          title: 'Concentración ininterrumpida.',
          description: 'Transforma salas de reuniones y oficinas en espacios de alto rendimiento, donde el silencio inteligente trabaja a favor de tu concentración.'
        },
      ]}
      colorCompany="#ffca00"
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
      title="Tratamiento acústico"
      description="Conoce proyectos de tratamiento acústico ejecutados por Fast Sistemas."
      items={[
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-1.webp",
          type: "Tratamiento acústico",
          href: "/es/acustica/tratamiento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-2.webp",
          type: "Tratamiento acústico",
          href: "/es/acustica/tratamiento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-3.webp",
          type: "Tratamiento acústico",
          href: "/es/acustica/tratamiento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-4.webp",
          type: "Tratamiento acústico",
          href: "/es/acustica/tratamiento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-5.webp",
          type: "Tratamiento acústico",
          href: "/es/acustica/tratamiento-acustico"
        },
        {
          image: "/products/cenario-tratamento-acustico-fast-sistemas-construtivos-6.webp",
          type: "Tratamiento acústico",
          href: "/es/acustica/tratamiento-acustico"
        }
      ]}
    />
    </LazySection>
  </>
}
