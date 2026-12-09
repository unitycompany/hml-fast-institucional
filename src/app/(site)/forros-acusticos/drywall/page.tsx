"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { CurrencyDollarIcon, PaintBrushIcon, ClockIcon, WrenchIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function ForrosAcusticosDrywallPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle='Placo: Parceira Oficial Fast.'
      companyDescription='A Placo Saint-Gobain é líder mundial em soluções de drywall e construção a seco.'
      colorCompany='#005EB8'
      titleBefore='Conforto Acústico de'
      titleImage='/textures/forro-drywall.webp'
      titleAfter='Alto Padrão Sem Pesar no Orçamento'
      description="Do residencial ao corporativo: formas, curvas e acabamentos únicos com performance sonora real sem comprometer o orçamento."
      productImage="/others/cenario-com-uso-de-forros-acusticos-de-drywall-fast-sistemas-construtivos.webp"
      graficTitle="Eficiência"
      graficDescription="Mais Rápido"
      graficPercentage={75}
      advantages={[
        {
          number: 80,
          title: 'Mais Absorção',
          description: 'Performance acústica real que elimina o eco e garante conforto sonoro em qualquer ambiente.'
        },
        {
          number: 100,
          title: 'Mais liberdade',
          description: 'Crie curvas, formas e recortes que outros forros não permitem, com acabamento contínuo e sem limites de design.'
        }
      ]}
    />
    <SistemaExplicado rota="/forros-acusticos/drywall" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Forros Acústicos de Drywall"
      imageProductFixed="/products/forro-perfurado.webp"
      badgeProductFixed="Placa acústica"
      titleProductFixed="Placa de Forro Acústico"
      descriptionProductFixed="Placa de gesso acartonado perfurada para forros acústicos, com alta performance na redução de ruídos."
      colorCompany="#005EB8"
      carouselItems={[
        {
          id: 1,
          productId: 'la-de-vidro-forro',
          imageProduct: '/products/la-de-vidro.webp',
          nameProduct: 'Lã de Vidro',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/manta-de-la-de-vidro-wallfelt-50-mm-rolo-15-m',
          textBadge: 'Absorção',
          descriptionProduct: 'Manta isolante para potencializar a absorção acústica.'
        },
        {
          id: 2,
          productId: 'perfil-canaleta-forro',
          imageProduct: '/products/f530.webp',
          nameProduct: 'Perfil Canaleta',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/perfil-drywall-f530-3.00-m',
          textBadge: 'Estrutura',
          descriptionProduct: 'Perfil metálico para estruturação do forro.'
        },
        {
          id: 3,
          productId: 'tirante-forro',
          imageProduct: '/products/tirante.webp',
          nameProduct: 'Tirante para Forro',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/tirante-10-50-cm',
          textBadge: 'Estrutura',
          descriptionProduct: 'Acessório metálico para sustentação e nivelamento do forro acústico.'
        },
        {
          id: 4,
          productId: 'suporte-nivelador',
          imageProduct: '/products/suporte-nivelador.webp',
          nameProduct: 'Suporte Nivelador',
          textBadge: 'Acabamento',
          descriptionProduct: 'Acessório para nivelamento e acabamento do forro acústico.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="ceilings" slot="after-products" />
    <LibraryHighlight topic="ceilings" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/forro-perfurado.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos.webp',
          alt: 'Forro acústico drywall em escritório'
        },
        {
          id: 2,
          image: '/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-2.webp',
          alt: 'Forro acústico em auditório'
        },
        {
          id: 3,
          image: '/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-3.webp',
          alt: 'Detalhe de forro acústico'
        },
        {
          id: 4,
          image: '/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-4.webp',
          alt: 'Forro acústico em sala de reunião'
        },
      ]}
      title="Descubra as vantagens dos Forros Acústicos de Drywall"
      benefits={[
        {
          id: 1,
          icon: CurrencyDollarIcon,
          title: 'O Melhor Negócio da Sua Obra',
          description: 'Performance acústica real com o menor investimento por metro quadrado, sem abrir mão do acabamento e da qualidade técnica do projeto.'
        },
        {
          id: 2,
          icon: PaintBrushIcon,
          title: 'Formas Que Outros Não Fazem',
          description: 'Crie curvas, recortes e formas que a alvenaria e os forros modulares não conseguem entregar, com acabamento contínuo e sem limites.'
        },
        {
          id: 3,
          icon: ClockIcon,
          title: 'Entrega Antes do Prazo',
          description: 'Instalação até 4x mais rápida que a alvenaria, sem entulho e sem etapas desnecessárias, liberando o ambiente em muito menos tempo.'
        },
        {
          id: 4,
          icon: WrenchIcon,
          title: 'Manutenção Que Não Para a Obra',
          description: 'Intervenções pontuais que corrigem qualquer problema sem precisar refazer o forro inteiro, economizando tempo e dinheiro na manutenção.'
        },
      ]}
      colorCompany="#005EB8"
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
      title="Forros Acústicos de Drywall"
      description="Conheça projetos com forros acústicos de drywall executados pela Fast Sistemas."
      items={[
        {
          image: "/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos.webp",
          type: "Forro Acústico Drywall",
          href: "/forros-acusticos/drywall"
        },
        {
          image: "/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-2.webp",
          type: "Forro Acústico Drywall",
          href: "/forros-acusticos/drywall"
        },
        {
          image: "/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-3.webp",
          type: "Forro Acústico Drywall",
          href: "/forros-acusticos/drywall"
        },
        {
          image: "/products/cenario-forro-removiveis-de-drywall-fast-sistemas-construtivos-4.webp",
          type: "Forro Acústico Drywall",
          href: "/forros-acusticos/drywall"
        },
        {
          image: "/others/cenario-com-uso-de-forros-acusticos-mineral-fast-sistemas-construtivos.webp",
          type: "Forro Acústico Drywall",
          href: "/forros-acusticos/drywall"
        },
        {
          image: "/others/cenario-com-uso-de-forros-de-drywall-fast-sistemas-construtivos.webp",
          type: "Forro Acústico Drywall",
          href: "/forros-acusticos/drywall"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/forros-acusticos/drywall" />
    </>
}
