"use client";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { ShieldCheckIcon, CompassToolIcon, UsersFourIcon, CertificateIcon } from "@phosphor-icons/react/dist/ssr";
import Range from "../../_components/Range";
import HeroDetailsSection from "../../_sections/details/HeroDetailsSection";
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
      companyTitle='Consultoria em Acústica'
      companyDescription='Oferecemos consultoria especializada para projetos acústicos sob medida.'
      colorCompany='#0369a1'
      titleBefore='Com nosso Serviço de Acústica'
      titleImage='/textures/la-de-pet.webp'
      titleAfter='seu projeto terá a acústica ideal!'
      description="Nossa equipe de especialistas desenvolve projetos acústicos personalizados para atender às necessidades específicas de cada ambiente."
      productImage="/others/tratamento-acustico-fast-sistemas-construtivos.webp"
      graficTitle="Satisfação dos clientes"
      graficDescription="Projetos bem-sucedidos"
      graficPercentage={98}
      advantages={[
        {
          number: 98,
          title: 'Alta satisfação',
          description: 'Clientes satisfeitos com nossos projetos acústicos.'
        },
        {
          number: 100,
          title: 'Projetos personalizados',
          description: 'Soluções sob medida para cada necessidade.'
        }
      ]}
    />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Consultoria Acústica"
      imageProductFixed="/products/projeto-acustico.png"
      badgeProductFixed="Serviço especializado"
      titleProductFixed="Projeto Acústico Completo"
      descriptionProductFixed="Desenvolvimento de projetos acústicos desde a análise até a execução final."
      colorCompany="#0369a1"
      carouselItems={[
        {
          id: 1,
          productId: 'medicao-acustica',
          imageProduct: '/products/medicao-acustica.png',
          nameProduct: 'Medição Acústica',
          textBadge: 'Diagnóstico',
          descriptionProduct: 'Medições técnicas para identificar problemas acústicos.'
        },
        {
          id: 2,
          productId: 'simulacao-acustica',
          imageProduct: '/products/simulacao-acustica.png',
          nameProduct: 'Simulação Acústica',
          textBadge: 'Projeto',
          descriptionProduct: 'Simulações computacionais para prever o comportamento acústico.'
        },
        {
          id: 3,
          productId: 'especificacao-materiais',
          imageProduct: '/products/especificacao-materiais.png',
          nameProduct: 'Especificação de Materiais',
          textBadge: 'Soluções',
          descriptionProduct: 'Indicação dos melhores materiais para cada projeto.'
        },
        {
          id: 4,
          productId: 'acompanhamento-obra',
          imageProduct: '/products/acompanhamento-obra.png',
          nameProduct: 'Acompanhamento de Obra',
          textBadge: 'Execução',
          descriptionProduct: 'Supervisão técnica durante a instalação.'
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
          alt: 'Equipe realizando medição acústica'
        },
        {
          id: 2,
          image: '/products/consultoria-acustica-aplicacao-2.png',
          alt: 'Projeto acústico em software'
        },
        {
          id: 3,
          image: '/products/consultoria-acustica-aplicacao-3.png',
          alt: 'Reunião de projeto acústico'
        },
        {
          id: 4,
          image: '/products/consultoria-acustica-aplicacao-4.png',
          alt: 'Instalação supervisionada'
        },
      ]}
      title="Descubra as vantagens da nossa Consultoria Acústica"
      benefits={[
        {
          id: 1,
          icon: CertificateIcon,
          title: 'Equipe Certificada',
          description: 'Profissionais especializados e certificados em acústica.'
        },
        {
          id: 2,
          icon: CompassToolIcon,
          title: 'Projetos Sob Medida',
          description: 'Soluções personalizadas para cada tipo de ambiente.'
        },
        {
          id: 3,
          icon: ShieldCheckIcon,
          title: 'Resultados Garantidos',
          description: 'Comprometimento com a performance acústica especificada.'
        },
        {
          id: 4,
          icon: UsersFourIcon,
          title: 'Suporte Completo',
          description: 'Acompanhamento desde o projeto até a entrega final.'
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
      title="Serviços de Acústica"
      description="Conheça projetos de consultoria acústica executados pela Fast Sistemas."
      items={[
        {
          image: "/others/foto-case-consultoria-acustica-1.webp",
          type: "Consultoria Acústica",
          href: "/acustica/tratamento-de-acustica"
        },
        {
          image: "/others/foto-case-consultoria-acustica-2.webp",
          type: "Consultoria Acústica",
          href: "/acustica/tratamento-de-acustica"
        },
        {
          image: "/others/foto-case-consultoria-acustica-3.webp",
          type: "Consultoria Acústica",
          href: "/acustica/tratamento-de-acustica"
        },
        {
          image: "/others/foto-case-consultoria-acustica-4.webp",
          type: "Consultoria Acústica",
          href: "/acustica/tratamento-de-acustica"
        }
      ]}
    />
    </LazySection>
  </>
}
