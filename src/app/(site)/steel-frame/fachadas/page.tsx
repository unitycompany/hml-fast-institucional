"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PaintBrushIcon, DropSlashIcon, ThermometerIcon, SpeedometerIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function SteelFrameFachadasPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle='Placo: parceira oficial da Fast'
      companyDescription='Sua parceira N°1 para soluções em Steel Frame e estruturas metálicas no Brasil.'
      colorCompany='#179cd7'
      titleBefore='Fachadas em Steel Frame:'
      titleImage='/textures/steel-frame.webp'
      titleAfter='performance e versatilidade em qualquer escala'
      description="Agilidade e versatilidade para obras comerciais ou residenciais. Garanta performance técnica com execução industrial."
      productImage="/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp"
      graficTitle="Precisão"
      graficDescription="Redução de Resíduos"
      graficPercentage={95}
      advantages={[
        {
          number: 60,
          title: 'Mais Rapidez',
          description: 'Obra concluída em até 60% menos tempo.'
        },
        {
          number: 75,
          title: 'Mais Leveza',
          description: 'Sistema 75% mais leve que a construção convencional.'
        }
      ]}
    />
    <SistemaExplicado rota="/steel-frame/fachadas" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Fachadas Steel Frame"
      imageProductFixed="/products/placa-glasroc.webp"
      badgeProductFixed="Acabamento principal"
      titleProductFixed="Placa Glasroc X"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/placa-glasroc-12.5-1.20-x-2.40-placo"
      descriptionProductFixed="Placa de gesso acartonado resistente à umidade, ideal para ambientes externos e áreas úmidas."
      colorCompany="#179cd7"
      carouselItems={[
        {
          id: 1,
          productId: 'guia-steel-frame',
          imageProduct: '/products/guia-steel-frame.webp',
          nameProduct: 'Perfil Guia Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-steel-frame-sf-90-x-0.80-mm-3.00-m',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil metálico galvanizado que serve como base para a montagem da estrutura da fachada.'
        },
        {
          id: 2,
          productId: 'montante-steel-frame',
          imageProduct: '/products/montante-steel-frame.webp',
          nameProduct: 'Perfil Montante Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-montante-de-steel-frame-sf-140-x-095-mm-300-m',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil metálico galvanizado que compõe a estrutura vertical da fachada.'
        },
        {
          id: 3,
          productId: 'parafuso-steel-frame',
          imageProduct: '/products/parafuso-steel-frame.webp',
          nameProduct: 'Parafuso Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/parafuso-steel-frame-broca-4.2-x-19-mm',
          textBadge: 'Fixação',
          descriptionProduct: 'Parafuso específico para fixação dos perfis na estrutura da fachada.'
        },
        {
          id: 4,
          productId: 'basecoat',
          imageProduct: '/products/basecoat.webp',
          nameProduct: 'Basecoat',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-basecoat-glasroc-grx-20-kg-placo',
          textBadge: 'Acabamento alternativo',
          descriptionProduct: 'Revestimento base para fachadas, proporcionando aderência para acabamentos finais.'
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
          image: '/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-1.webp',
          alt: 'Fachada moderna em steel frame'
        },
        {
          id: 2,
          image: '/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-2.webp',
          alt: 'Detalhe de fachada cimentícia'
        },
        {
          id: 3,
          image: '/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3.webp',
          alt: 'Fachada residencial steel frame'
        },
        {
          id: 4,
          image: '/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-4.webp',
          alt: 'Acabamento de fachada'
        },
      ]}
      title="Tecnologia Aliada a Performance"
      benefits={[
        {
          id: 1,
          icon: PaintBrushIcon,
          title: 'Liberdade de Design',
          description: 'Crie curvas e acabamentos que a alvenaria comum não consegue fazer.'
        },
        {
          id: 2,
          icon: DropSlashIcon,
          title: 'Zero Infiltração',
          description: 'Proteção total contra umidade e mofo para uma obra sempre seca.'
        },
        {
          id: 3,
          icon: ThermometerIcon,
          title: 'Conforto Térmico',
          description: 'Ambiente sempre fresco e agradável, economizando na conta de luz.'
        },
        {
          id: 4,
          icon: SpeedometerIcon,
          title: 'Agilidade na Entrega',
          description: 'Acelere o cronograma e garanta que a obra termine muito antes do esperado.'
        },
      ]}
      colorCompany="#179cd7"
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
      title="Fachadas em Steel Frame"
      description="Conheça projetos de fachadas executados com a tecnologia Steel Frame."
      items={[
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-1.webp",
          type: "Fachadas Steel Frame",
          href: "/steel-frame/fachadas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
          type: "Fachadas Steel Frame",
          href: "/steel-frame/fachadas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3.webp",
          type: "Fachadas Steel Frame",
          href: "/steel-frame/fachadas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-4.webp",
          type: "Fachadas Steel Frame",
          href: "/steel-frame/fachadas"
        },
        {
          image: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp",
          type: "Fachadas Steel Frame",
          href: "/steel-frame/fachadas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3.webp",
          type: "Fachadas Steel Frame",
          href: "/steel-frame/fachadas"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/steel-frame/fachadas" />
    </>
}
