"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PaintBrushIcon, DropSlashIcon, ThermometerIcon, SpeedometerIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function SteelFrameFachadasPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle='Placo: Socia Oficial de Fast'
      companyDescription='Tu socia N°1 en soluciones de Steel Frame y estructuras metálicas en Brasil.'
      colorCompany='#179cd7'
      titleBefore='Fachadas en Steel Frame:'
      titleImage='/textures/steel-frame.webp'
      titleAfter='rendimiento y versatilidad en cualquier escala'
      description="Agilidad y versatilidad para obras comerciales o residenciales. Garantiza rendimiento técnico con ejecución industrial."
      productImage="/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp"
      graficTitle="Precisión"
      graficDescription="Reducción de residuos"
      graficPercentage={95}
      advantages={[
        {
          number: 60,
          title: 'Más rapidez',
          description: 'Obra terminada en hasta un 60% menos de tiempo.'
        },
        {
          number: 75,
          title: 'Más ligereza',
          description: 'Sistema 75% más liviano que la construcción convencional.'
        }
      ]}
    />
    <SistemaExplicado rota="/steel-frame/fachadas" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiencia de punta a punta: todo para fachadas de Steel Frame"
      imageProductFixed="/products/placa-glasroc.webp"
      badgeProductFixed="Terminación principal"
      titleProductFixed="Placa Glasroc X"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/placa-glasroc-12.5-1.20-x-2.40-placo"
      descriptionProductFixed="Placa de yeso resistente a la humedad, ideal para ambientes exteriores y áreas húmedas."
      colorCompany="#179cd7"
      carouselItems={[
        {
          id: 1,
          productId: 'guia-steel-frame',
          imageProduct: '/products/guia-steel-frame.webp',
          nameProduct: 'Perfil guía Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/guia-steel-frame-sf-90-x-0.80-mm-3.00-m',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil metálico galvanizado que sirve de base para el montaje de la estructura de la fachada.'
        },
        {
          id: 2,
          productId: 'montante-steel-frame',
          imageProduct: '/products/montante-steel-frame.webp',
          nameProduct: 'Perfil montante Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-montante-de-steel-frame-sf-140-x-095-mm-300-m',
          textBadge: 'Estructura',
          descriptionProduct: 'Perfil metálico galvanizado que compone la estructura vertical de la fachada.'
        },
        {
          id: 3,
          productId: 'parafuso-steel-frame',
          imageProduct: '/products/parafuso-steel-frame.webp',
          nameProduct: 'Tornillo Steel Frame',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/parafuso-steel-frame-broca-4.2-x-19-mm',
          textBadge: 'Fijación',
          descriptionProduct: 'Tornillo específico para fijar los perfiles en la estructura de la fachada.'
        },
        {
          id: 4,
          productId: 'basecoat',
          imageProduct: '/products/basecoat.webp',
          nameProduct: 'Basecoat',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/massa-basecoat-glasroc-grx-20-kg-placo',
          textBadge: 'Terminación alternativa',
          descriptionProduct: 'Revestimiento base para fachadas, que brinda adherencia para las terminaciones finales.'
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
          alt: 'Fachada moderna en steel frame'
        },
        {
          id: 2,
          image: '/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-2.webp',
          alt: 'Detalle de fachada cementicia'
        },
        {
          id: 3,
          image: '/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3.webp',
          alt: 'Fachada residencial en steel frame'
        },
        {
          id: 4,
          image: '/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-4.webp',
          alt: 'Terminación de fachada'
        },
      ]}
      title="Tecnología aliada al rendimiento"
      benefits={[
        {
          id: 1,
          icon: PaintBrushIcon,
          title: 'Libertad de diseño',
          description: 'Crea curvas y terminaciones que la mampostería común no puede lograr.'
        },
        {
          id: 2,
          icon: DropSlashIcon,
          title: 'Cero filtraciones',
          description: 'Protección total contra la humedad y el moho para una obra siempre seca.'
        },
        {
          id: 3,
          icon: ThermometerIcon,
          title: 'Confort térmico',
          description: 'Ambiente siempre fresco y agradable, con ahorro en la factura de luz.'
        },
        {
          id: 4,
          icon: SpeedometerIcon,
          title: 'Agilidad en la entrega',
          description: 'Acelera el cronograma y garantiza que la obra termine mucho antes de lo esperado.'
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
      title="Fachadas en Steel Frame"
      description="Conoce proyectos de fachadas ejecutados con la tecnología Steel Frame."
      items={[
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-1.webp",
          type: "Fachadas de Steel Frame",
          href: "/es/steel-frame/fachadas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-2.webp",
          type: "Fachadas de Steel Frame",
          href: "/es/steel-frame/fachadas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3.webp",
          type: "Fachadas de Steel Frame",
          href: "/es/steel-frame/fachadas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-4.webp",
          type: "Fachadas de Steel Frame",
          href: "/es/steel-frame/fachadas"
        },
        {
          image: "/others/fachada-de-steel-frame-glasroc-fast-sistemas-construtivos.webp",
          type: "Fachadas de Steel Frame",
          href: "/es/steel-frame/fachadas"
        },
        {
          image: "/products/cenario-fachada-de-steel-frame-fast-sistemas-construtivos-3.webp",
          type: "Fachadas de Steel Frame",
          href: "/es/steel-frame/fachadas"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/steel-frame/fachadas" />
    </>
}
