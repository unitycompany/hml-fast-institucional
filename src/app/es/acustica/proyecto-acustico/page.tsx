"use client";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { ShieldCheckIcon, CompassToolIcon, UsersFourIcon, CertificateIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function AcusticaTratamentoDeAcusticaPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/ecophone-icon.webp'
      companyTitle='Consultoría en acústica'
      companyDescription='Ofrecemos consultoría especializada para proyectos acústicos a medida.'
      colorCompany='#0369a1'
      titleBefore='Con nuestro servicio de acústica'
      titleImage='/textures/la-de-pet.webp'
      titleAfter='¡tu proyecto tendrá la acústica ideal!'
      description="Nuestro equipo de especialistas desarrolla proyectos acústicos personalizados para atender las necesidades específicas de cada ambiente."
      productImage="/others/tratamento-acustico-fast-sistemas-construtivos.webp"
      graficTitle="Satisfacción de los clientes"
      graficDescription="Proyectos exitosos"
      graficPercentage={98}
      advantages={[
        {
          number: 98,
          title: 'Alta satisfacción',
          description: 'Clientes satisfechos con nuestros proyectos acústicos.'
        },
        {
          number: 100,
          title: 'Proyectos personalizados',
          description: 'Soluciones a medida para cada necesidad.'
        }
      ]}
    />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para consultoría acústica"
      imageProductFixed="/products/projeto-acustico.png"
      badgeProductFixed="Servicio especializado"
      titleProductFixed="Proyecto acústico completo"
      descriptionProductFixed="Desarrollo de proyectos acústicos desde el análisis hasta la ejecución final."
      colorCompany="#0369a1"
      carouselItems={[
        {
          id: 1,
          productId: 'medicao-acustica',
          imageProduct: '/products/medicao-acustica.png',
          nameProduct: 'Medición acústica',
          textBadge: 'Diagnóstico',
          descriptionProduct: 'Mediciones técnicas para identificar problemas acústicos.'
        },
        {
          id: 2,
          productId: 'simulacao-acustica',
          imageProduct: '/products/simulacao-acustica.png',
          nameProduct: 'Simulación acústica',
          textBadge: 'Proyecto',
          descriptionProduct: 'Simulaciones computacionales para prever el comportamiento acústico.'
        },
        {
          id: 3,
          productId: 'especificacao-materiais',
          imageProduct: '/products/especificacao-materiais.png',
          nameProduct: 'Especificación de materiales',
          textBadge: 'Soluciones',
          descriptionProduct: 'Indicación de los mejores materiales para cada proyecto.'
        },
        {
          id: 4,
          productId: 'acompanhamento-obra',
          imageProduct: '/products/acompanhamento-obra.png',
          nameProduct: 'Seguimiento de obra',
          textBadge: 'Ejecución',
          descriptionProduct: 'Supervisión técnica durante la instalación.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="acoustic" slot="after-products" />
    <LibraryHighlight topic="acoustic" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/projeto-acustico.png"
      galeryItems={[
        {
          id: 1,
          image: '/products/consultoria-acustica-aplicacao-1.png',
          alt: 'Equipo realizando una medición acústica'
        },
        {
          id: 2,
          image: '/products/consultoria-acustica-aplicacao-2.png',
          alt: 'Proyecto acústico en software'
        },
        {
          id: 3,
          image: '/products/consultoria-acustica-aplicacao-3.png',
          alt: 'Reunión de proyecto acústico'
        },
        {
          id: 4,
          image: '/products/consultoria-acustica-aplicacao-4.png',
          alt: 'Instalación supervisada'
        },
      ]}
      title="Descubre las ventajas de nuestra consultoría acústica"
      benefits={[
        {
          id: 1,
          icon: CertificateIcon,
          title: 'Equipo certificado',
          description: 'Profesionales especializados y certificados en acústica.'
        },
        {
          id: 2,
          icon: CompassToolIcon,
          title: 'Proyectos a medida',
          description: 'Soluciones personalizadas para cada tipo de ambiente.'
        },
        {
          id: 3,
          icon: ShieldCheckIcon,
          title: 'Resultados garantizados',
          description: 'Compromiso con el rendimiento acústico especificado.'
        },
        {
          id: 4,
          icon: UsersFourIcon,
          title: 'Soporte completo',
          description: 'Seguimiento desde el proyecto hasta la entrega final.'
        },
      ]}
      colorCompany="#0369a1"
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
      title="Servicios de acústica"
      description="Conoce proyectos de consultoría acústica ejecutados por Fast Sistemas."
      items={[
        {
          image: "/others/foto-case-consultoria-acustica-1.webp",
          type: "Consultoría acústica",
          href: "/es/acustica/proyecto-acustico"
        },
        {
          image: "/others/foto-case-consultoria-acustica-2.webp",
          type: "Consultoría acústica",
          href: "/es/acustica/proyecto-acustico"
        },
        {
          image: "/others/foto-case-consultoria-acustica-3.webp",
          type: "Consultoría acústica",
          href: "/es/acustica/proyecto-acustico"
        },
        {
          image: "/others/foto-case-consultoria-acustica-4.webp",
          type: "Consultoría acústica",
          href: "/es/acustica/proyecto-acustico"
        }
      ]}
    />
    </LazySection>
  </>
}
