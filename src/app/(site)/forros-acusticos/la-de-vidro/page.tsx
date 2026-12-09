"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { PaintBrushIcon, WrenchIcon, ClockIcon, FireIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosAcusticosLaDeVidroPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/ecophone-icon.webp'
      companyTitle='Ecophon: Parceira Oficial Fast.'
      companyDescription='A Isover Saint Gobain é líder mundial em soluções de isolamento térmico e acústico.'
      colorCompany='#ffce16'
      titleBefore='Acabamento Impecável e'
      titleImage='/textures/la-de-vidro.webp'
      titleAfter='Silêncio Absoluto em Um Só Forro'
      description="Do escritório ao auditório: elimine o eco e entregue ambientes silenciosos e visualmente impecáveis com o que há de mais moderno em acústica."
      productImage="/others/forro-de-la-de-vidro-fast-sistemas-construtivos.webp"
      graficTitle="Isolamento de Impacto"
      graficDescription="Menos Ruído"
      graficPercentage={75}
      advantages={[
        {
          number: 65,
          title: 'Menos Reverberação',
          description: 'Absorção superior à do drywall comum que elimina o eco e entrega clareza sonora real.'
        },
        {
          number: 83,
          title: 'Mais Reflexão de Luz',
          description: 'Um forro que ilumina mais o ambiente e reduz o consumo de energia com iluminação artificial.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-acusticos/la-de-vidro" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Forros Acústicos com Lã de Vidro"
      imageProductFixed="/products/la-de-vidro.webp"
      badgeProductFixed="Material acústico"
      titleProductFixed="Lã de Vidro"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m"
      descriptionProductFixed="Isolante termoacústico de fibras de vidro com excelente desempenho em forros."
      colorCompany="#ffce16"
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
      imageProductFixed="/products/la-de-vidro.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/la-de-vidro-aplicacao-1.webp',
          alt: 'Forro acústico com lã de vidro em escritório'
        },
        {
          id: 2,
          image: '/products/la-de-vidro-aplicacao-2.webp',
          alt: 'Aplicação de lã de vidro em forro'
        },
        {
          id: 3,
          image: '/products/la-de-vidro-aplicacao-3.webp',
          alt: 'Forro finalizado com tratamento acústico'
        },
        {
          id: 4,
          image: '/products/la-de-vidro-aplicacao-4.webp',
          alt: 'Detalhe de forro acústico'
        },
      ]}
      title="Descubra as vantagens dos Forros com Lã de Vidro"
      benefits={[
        {
          id: 1,
          icon: PaintBrushIcon,
          title: 'Acabamento que Impressiona',
          description: 'Superfície limpa e sofisticada que eleva o padrão visual do ambiente. Um forro que entrega beleza real e valoriza qualquer espaço.'
        },
        {
          id: 2,
          icon: WrenchIcon,
          title: 'Manutenção Sem Dor de Cabeça',
          description: 'Sistema modular com acesso fácil ao entreforro para reparos elétricos e hidráulicos rápidos, sem quebrar, sujar ou parar a obra.'
        },
        {
          id: 3,
          icon: ClockIcon,
          title: 'Obra Rápida, Entrega no Prazo',
          description: 'Painéis leves e de encaixe preciso que aceleram a instalação e permitem entregar o ambiente no prazo sem retrabalho e sem entulho.'
        },
        {
          id: 4,
          icon: FireIcon,
          title: 'Blindagem Total Contra o Fogo',
          description: 'Material incombustível que não propaga chamas, garantindo a segurança do ambiente e atendendo às exigências técnicas das normas de construção.'
        },
      ]}
      colorCompany="#ffce16"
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
      title="Forros Acústicos com Lã de Vidro"
      description="Conheça projetos com forros acústicos de lã de vidro executados pela Fast Sistemas."
      items={[
        {
          image: "/products/la-de-vidro-aplicacao-1.webp",
          type: "Forro Lã de Vidro",
          href: "/forros-acusticos/la-de-vidro"
        },
        {
          image: "/products/la-de-vidro-aplicacao-2.webp",
          type: "Forro Lã de Vidro",
          href: "/forros-acusticos/la-de-vidro"
        },
        {
          image: "/products/la-de-vidro-aplicacao-3.webp",
          type: "Forro Lã de Vidro",
          href: "/forros-acusticos/la-de-vidro"
        },
        {
          image: "/products/la-de-vidro-aplicacao-4.webp",
          type: "Forro Lã de Vidro",
          href: "/forros-acusticos/la-de-vidro"
        },
        {
          image: "/others/la-de-vidro-banner-fast-sistemas-construtivos.webp",
          type: "Forro Lã de Vidro",
          href: "/forros-acusticos/la-de-vidro"
        },
        {
          image: "/others/parede-de-la-de-vidro-fast-sistemas-construtivos.webp",
          type: "Forro Lã de Vidro",
          href: "/forros-acusticos/la-de-vidro"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-acusticos/la-de-vidro" />
    </>
}
