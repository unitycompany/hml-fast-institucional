"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { SpeakerSimpleSlashIcon, RecycleIcon, LeafIcon, ThermometerIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function LaDePetPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/ecofiber-icon.webp'
      companyTitle='EcoFiber: Proveedor Oficial de Fast.'
      companyDescription='Trabajamos con los mejores fabricantes de soluciones acústicas sostenibles.'
      colorCompany='#76B82A'
      titleBefore='Eficiencia sostenible:'
      titleImage='/textures/la-de-pet.webp'
      titleAfter='El futuro del aislamiento de alto rendimiento.'
      description="Sal de lo común con la lana que no pica ni agrede tu salud. Máxima practicidad y 100% de conciencia ambiental para tu proyecto."
      productImage="/others/parede-de-la-de-pet-fast-sistemas-construtivos.webp"
      graficTitle="Obra inteligente"
      graficDescription="Reciclable"
      graficPercentage={100}
      advantages={[
        {
          number: 100,
          title: 'Más sostenibilidad',
          description: 'Transforma botellas PET en tecnología de élite. Un aislamiento 100% reciclado que valoriza tu obra con conciencia e innovación real.'
        },
        {
          number: 70,
          title: 'Más silencio',
          description: 'Bloquea los ruidos con inteligencia. La fibra tecnológica garantiza 70% de absorción sonora para un ambiente más tranquilo y productivo.'
        }
      ]}
    />
    <SistemaExplicado rota="/acustica/la-de-pet" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para lana de PET"
      imageProductFixed="/products/la-de-pet.webp"
      badgeProductFixed="Producto sostenible"
      titleProductFixed="Lana de PET"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/la-de-pet-m48-120-x-250-m-060-c2-30-m"
      descriptionProductFixed="Aislante acústico ecológico fabricado con fibras de PET reciclado."
      colorCompany="#76B82A"
      carouselItems={[
        {
          id: 1,
          productId: 'placa-performa-pet',
          imageProduct: '/products/placa-performa.webp',
          nameProduct: 'Placa Performa',
          textBadge: 'Terminación',
          descriptionProduct: 'Placa perforada para la terminación de sistemas con lana de PET.'
        },
        {
          id: 2,
          productId: 'montante-drywall-pet',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Montante para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/montante-drywall-m90-3.00-m',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil metálico para estructurar paredes con lana de PET.'
        },
        {
          id: 3,
          productId: 'placa-standard-pet',
          imageProduct: '/products/placa-de-drywall.webp',
          nameProduct: 'Placa Standard',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-st-13-0.60-m-x-2.00-m-placo',
          textBadge: 'Cierre',
          descriptionProduct: 'Placa de yeso para el cierre del sistema acústico.'
        },
        {
          id: 4,
          productId: 'massa-de-drywall-pet',
          imageProduct: '/products/massa-de-drywall.webp',
          nameProduct: 'Masilla para drywall',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg',
          textBadge: 'Terminación',
          descriptionProduct: 'Masilla para la terminación de sistemas con lana de PET.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="acoustic" slot="after-products" />
    <LibraryHighlight topic="acoustic" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/la-de-pet.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-la-de-pet-fast-sistemas-construtivos-1.webp',
          alt: 'Lana de PET en pared acústica'
        },
        {
          id: 2,
          image: '/products/cenario-la-de-pet-fast-sistemas-construtivos-2.webp',
          alt: 'Panel decorativo de PET'
        },
        {
          id: 3,
          image: '/products/cenario-la-de-pet-fast-sistemas-construtivos-3.webp',
          alt: 'Instalación de lana de PET'
        },
        {
          id: 4,
          image: '/products/cenario-la-de-pet-fast-sistemas-construtivos-4.webp',
          alt: 'Ambiente con tratamiento de lana de PET'
        },
      ]}
      title="Descubre las ventajas de la lana de PET"
      benefits={[
        {
          id: 1,
          icon: RecycleIcon,
          title: 'Inversión sostenible.',
          description: 'Blinda tu proyecto con innovación. Transforma botellas PET en la más alta tecnología, que valoriza tu patrimonio y respeta el planeta de verdad.'
        },
        {
          id: 2,
          icon: SpeakerSimpleSlashIcon,
          title: 'Tranquilidad absoluta.',
          description: 'El ruido de la calle no entra aquí. La fibra tecnológica absorbe los ruidos con inteligencia y brinda la tranquilidad que tu casa merece.'
        },
        {
          id: 3,
          icon: LeafIcon,
          title: 'Manipulación limpia.',
          description: 'Instalación rápida y sin sufrimiento. El material que no pica es liviano y práctico de aplicar, lo que garantiza agilidad y una obra sin suciedad.'
        },
        {
          id: 4,
          icon: ThermometerIcon,
          title: 'Clima inteligente',
          description: 'Domina la temperatura sin quemar dinero. El blindaje térmico de alto rendimiento mantiene la casa fresca y garantiza un ahorro real en la factura de luz.'
        },
      ]}
      colorCompany="#76B82A"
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
      title="Acústica con lana de PET"
      description="Conoce proyectos sostenibles con lana de PET ejecutados por Fast Sistemas."
      items={[
        {
          image: "/products/cenario-la-de-pet-fast-sistemas-construtivos-1.webp",
          type: "Lana de PET",
          href: "/es/acustica/lana-de-pet"
        },
        {
          image: "/products/cenario-la-de-pet-fast-sistemas-construtivos-2.webp",
          type: "Lana de PET",
          href: "/es/acustica/lana-de-pet"
        },
        {
          image: "/products/cenario-la-de-pet-fast-sistemas-construtivos-3.webp",
          type: "Lana de PET",
          href: "/es/acustica/lana-de-pet"
        },
        {
          image: "/products/cenario-la-de-pet-fast-sistemas-construtivos-4.webp",
          type: "Lana de PET",
          href: "/es/acustica/lana-de-pet"
        },
        {
          image: "/others/parede-de-la-de-pet-fast-sistemas-construtivos.webp",
          type: "Lana de PET",
          href: "/es/acustica/lana-de-pet"
        },
        {
          image: "/others/parede-de-la-de-pet-fast-sistemas-construtivos-2.webp",
          type: "Lana de PET",
          href: "/es/acustica/lana-de-pet"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/acustica/la-de-pet" />
    </>
}
