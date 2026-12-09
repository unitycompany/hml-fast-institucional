"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { ShieldCheckIcon, DropSlashIcon, LightningIcon, BuildingsIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosAcusticosMineralPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/icon-fast-sistemas-construtivos.svg'
      companyTitle='Fast Sistemas: Referência em Construção Leve'
      companyDescription='Escritórios, hospitais e grandes projetos: estrutura rígida que não deforma e preserva o padrão visual por muito mais tempo.'
      colorCompany='#d21217'
      titleBefore='Apresentação Perfeita que'
      titleImage='/textures/forro-mineral.webp'
      titleAfter='Resiste ao Tempo e à Umidade'
      description="Os forros minerais são ideais para escritórios, hospitais e ambientes que exigem alto desempenho acústico."
      productImage="/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp"
      graficTitle="Ambiente Saudável"
      graficDescription="Hipoalergênico"
      graficPercentage={100}
      advantages={[
        {
          number: 95,
          title: 'Mais Resistência',
          description: 'Mantém a rigidez e o padrão visual intacto mesmo em ambientes com alta umidade.'
        },
        {
          number: 50,
          title: 'Mais Durabilidade',
          description: 'Garante o dobro da vida útil de um forro de gesso comum sem perder o visual.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-acusticos/mineral" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Forros Acústicos Minerais"
      imageProductFixed="/products/forro-mineral.webp"
      badgeProductFixed="Placa acústica"
      titleProductFixed="Placa de Forro Mineral"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/forro-de-fibra-mineral-owa-sinfonia-humancare-t24-625-x-625-x-15-mm"
      descriptionProductFixed="Placa de lã mineral com alta performance acústica, ideal para ambientes corporativos."
      colorCompany="#d21217"
      carouselItems={[
        {
          id: 1,
          productId: 'tirante-forro',
          imageProduct: '/products/tirante.webp',
          nameProduct: 'Tirante para Forro',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/tirante-10-50-cm',
          textBadge: 'Estrutura',
          descriptionProduct: 'Acessório metálico para sustentação e nivelamento do forro acústico.'
        },
        {
          id: 2,
          productId: 'perfil-canaleta-forro-lv',
          imageProduct: '/products/f530.webp',
          nameProduct: 'Perfil Canaleta',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-drywall-f530-3.00-m',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil metálico para estruturação do sistema de forro.'
        },
        {
          id: 3,
          productId: 'perfil-t-travessa',
          imageProduct: '/products/perfil-t-travessa.webp',
          nameProduct: 'Perfil T Travessa',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil metálico para travamento e reforço da estrutura do forro acústico.'
        },
        {
          id: 4,
          productId: 'presilha',
          imageProduct: '/products/presilha.webp',
          nameProduct: 'Presilha',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/presilha-de-placa-removivel',
          textBadge: 'Fixação',
          descriptionProduct: 'Acessório para fixação dos perfis na estrutura do forro acústico.'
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
          alt: 'Forro mineral em escritório corporativo'
        },
        {
          id: 2,
          image: '/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-2.webp',
          alt: 'Forro mineral em hospital'
        },
        {
          id: 3,
          image: '/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-3.webp',
          alt: 'Instalação de forro mineral'
        },
        {
          id: 4,
          image: '/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-4.webp',
          alt: 'Forro mineral em sala de reunião'
        },
      ]}
      title="Descubra as vantagens dos Forros Minerais"
      benefits={[
        {
          id: 1,
          icon: ShieldCheckIcon,
          title: 'O Padrão que a Saúde Exige',
          description: 'Material hipoalergênico e atóxico aprovado para hospitais, clínicas e ambientes onde a saúde e o bem-estar dos ocupantes é prioridade.'
        },
        {
          id: 2,
          icon: DropSlashIcon,
          title: 'Resistente Onde Outros Cedem',
          description: 'Mantém a forma e o padrão visual mesmo em ambientes com até 95% de umidade, sem deformações, sem trocas e sem custo extra.'
        },
        {
          id: 3,
          icon: LightningIcon,
          title: 'Instala Rápido, Acessa Fácil',
          description: 'Painéis modulares que encaixam com agilidade e permitem acesso imediato ao entreforro para reparos sem quebrar ou sujar o ambiente.'
        },
        {
          id: 4,
          icon: BuildingsIcon,
          title: 'Padrão Corporativo Global',
          description: 'Superfície rígida com acabamento limpo e uniforme que eleva o padrão estético de escritórios, hotéis e grandes empreendimentos.'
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
      title="Forros Acústicos Minerais"
      description="Conheça projetos com forros minerais executados pela Fast Sistemas."
      items={[
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos.webp",
          type: "Forro Mineral",
          href: "/forros-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-2.webp",
          type: "Forro Mineral",
          href: "/forros-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-3.webp",
          type: "Forro Mineral",
          href: "/forros-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-4.webp",
          type: "Forro Mineral",
          href: "/forros-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-5.webp",
          type: "Forro Mineral",
          href: "/forros-acusticos/mineral"
        },
        {
          image: "/products/cenario-forros-removiveis-mineral-fast-sistemas-construtivos-6.webp",
          type: "Forro Mineral",
          href: "/forros-acusticos/mineral"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-acusticos/mineral" />
    </>
}
