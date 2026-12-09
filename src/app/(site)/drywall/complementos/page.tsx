"use client";
import PerguntasFrequentes from "@/components/ui/PerguntasFrequentes";
import SistemaExplicado from "@/components/ui/SistemaExplicado";
import LibraryHighlight from "@/components/ui/LibraryHighlight";
import ContextualCta from "@/components/ui/ContextualCta";
import { ClockIcon, PuzzlePieceIcon, ShieldCheckIcon, PackageIcon } from "@phosphor-icons/react/dist/ssr";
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

export default function DrywallComplementosPage() {
  return <>
    <HeroDetailsSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle='Placo: Parceira Oficial Fast'
      companyDescription='A Placo Saint-Gobain é líder mundial em soluções de drywall e construção a seco.'
      colorCompany='#005EB7'
      titleBefore='Complementos de Drywall:'
      titleImage='/textures/placa-osb.webp'
      titleAfter='o segredo do acabamento profissional'
      description="Garanta a durabilidade e a perfeição técnica da sua obra com acessórios de alta performance que eliminam falhas e retrabalhos."
      productImage="/others/cenario-complemento-de-drywall-fast-sistemas-construtivos.webp"
      graficTitle="Precisão"
      graficDescription="Acabamento Perfeito"
      graficPercentage={100}
      advantages={[
        {
          number: 95,
          title: 'Mais Qualidade',
          description: 'Complementos que garantem um acabamento de alto padrão e resultado profissional.'
        },
        {
          number: 100,
          title: 'Sistema Completo',
          description: 'Encontre todos os itens necessários para garantir a máxima performance da sua obra.'
        }
      ]}
    />
    <SistemaExplicado rota="/drywall/complementos" />
    <Range />
    <LazySection minHeight="500px">
    <LazyProductDetailsSection 
      title="Eficiência de ponta a ponta: tudo para Complementos de Drywall"
      imageProductFixed="/products/massa-de-drywall.webp"
      badgeProductFixed="Acabamento"
      titleProductFixed="Massa para Drywall"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/massa-drywall-5-kg"
      descriptionProductFixed="Massa especial para tratamento de juntas, proporcionando acabamento liso e uniforme."
      colorCompany="#005EB7"
      carouselItems={[
        {
          id: 1,
          productId: 'fita-telada',
          imageProduct: '/products/fita-telada.webp',
          nameProduct: 'Fita Telada',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/fita-telada-drywall-ourofix-90-m-azul',
          textBadge: 'Juntas',
          descriptionProduct: 'Fita de papel ou fibra para reforço de juntas.'
        },
        {
          id: 2,
          productId: 'bucha-de-vedacao',
          imageProduct: '/products/bucha-de-vedacao.webp',
          nameProduct: 'Bucha de Vedação',
          textBadge: 'Fixação',
          descriptionProduct: 'Bucha para fixação segura de objetos em paredes de drywall.'
        },
        {
          id: 3,
          productId: 'placa-osb',
          imageProduct: '/products/placa-osb.webp',
          nameProduct: 'Placa OSB',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/osb-home-plus-95-mm-lp-1.20-x-2.40-m',
          textBadge: 'Reforço',
          descriptionProduct: 'Placa de madeira orientada para reforço estrutural.'
        },
        {
          id: 4,
          productId: 'banda-acustica',
          imageProduct: '/products/banda-acustica.webp',
          nameProduct: 'Banda Acústica',
          textBadge: 'Isolamento',
          descriptionProduct: 'Fita de espuma para isolamento acústico em perfis.'
        },
      ]}
    />
    </LazySection>
<ContextualCta kind="drywall" slot="after-products" />
    <LibraryHighlight topic="drywall" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/massa-de-drywall.webp"
      galeryItems={[
        {
          id: 1,
          image: '/products/cenario-complemento-drywall-fast-sistemas-construtivos-1.webp',
          alt: 'Aplicação de massa em drywall'
        },
        {
          id: 2,
          image: '/products/cenario-complemento-drywall-fast-sistemas-construtivos-2.webp',
          alt: 'Fixação com parafusos'
        },
        {
          id: 3,
          image: '/products/cenario-complemento-drywall-fast-sistemas-construtivos-3.webp',
          alt: 'Instalação de cantoneira'
        },
        {
          id: 4,
          image: '/products/cenario-complemento-drywall-fast-sistemas-construtivos-4.webp',
          alt: 'Acabamento final drywall'
        },
      ]}
      title="Tecnologia Aliada a Performance"
      benefits={[
        {
          id: 1,
          icon: ClockIcon,
          title: 'Instalação Acelerada',
          description: 'Otimize o processo de montagem com acessórios desenvolvidos para facilitar a aplicação e ganhar velocidade no canteiro.'
        },
        {
          id: 2,
          icon: PuzzlePieceIcon,
          title: 'Resultado Sem Retoque',
          description: 'Elimine custos de pós-obra e retrabalhos com massas e fitas de alta performance que garantem juntas perfeitamente lisas.'
        },
        {
          id: 3,
          icon: ShieldCheckIcon,
          title: 'Performance Blindada',
          description: 'Proteja seu investimento com o sistema integrado que garante a vedação acústica e a durabilidade total da estrutura.'
        },
        {
          id: 4,
          icon: PackageIcon,
          title: 'Logística Sincronizada',
          description: 'Receba o sistema completo de uma só vez e evite paradas desnecessárias por falta de componentes essenciais.'
        },
      ]}
      colorCompany="#005EB7"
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
      title="Complementos de Drywall"
      description="Conheça a aplicação dos complementos de drywall em projetos reais."
      items={[
        {
          image: "/products/cenario-complemento-drywall-fast-sistemas-construtivos-1.webp",
          type: "Complementos Drywall",
          href: "/drywall/complementos"
        },
        {
          image: "/products/cenario-complemento-drywall-fast-sistemas-construtivos-2.webp",
          type: "Complementos Drywall",
          href: "/drywall/complementos"
        },
        {
          image: "/products/cenario-complemento-drywall-fast-sistemas-construtivos-3.webp",
          type: "Complementos Drywall",
          href: "/drywall/complementos"
        },
        {
          image: "/products/cenario-complemento-drywall-fast-sistemas-construtivos-4.webp",
          type: "Complementos Drywall",
          href: "/drywall/complementos"
        },
        {
          image: "/products/cenario-parade-de-drywall-4.webp",
          type: "Complementos Drywall",
          href: "/drywall/complementos"
        },
        {
          image: "/products/cenario-parade-de-drywall-2.webp",
          type: "Complementos Drywall",
          href: "/drywall/complementos"
        }
      ]}
    />
    </LazySection>
  <PerguntasFrequentes rota="/drywall/complementos" />
    </>
}
