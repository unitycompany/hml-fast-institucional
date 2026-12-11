"use client";
import ContextualCta from "@/components/ui/ContextualCta";
import { TruckIcon, PercentIcon, CubeIcon, UsersIcon } from "@phosphor-icons/react/dist/ssr";
import Range from "../_components/Range";
import HeroAtacadoSection from "./HeroAtacadoSection";
import {
  LazyProductDetailsSection,
  LazyBenefitsDetailsSection,
  LazyPartnershipsSection,
  LazyAboutSection,
} from "@/components/ui/LazySections";
import LazySection from "@/components/ui/LazySection";
import { useIdioma } from "@/i18n/useIdioma";
import { ATACADO_ES } from "./es";

export default function AtacadoPage() {
  const { t } = useIdioma(ATACADO_ES);
  return <>
    <HeroAtacadoSection 
      companyImage='/brands/placo-icon.svg'
      companyTitle={t('Maior revendedor de Drywall Placo do Brasil')}
      companyDescription={t('Sua parceira N°1 em materiais de construção a seco no Brasil.')}
      colorCompany='#dc0e28'
      titleBefore={t('Fast Atacado:')}
      titleImage='/textures/perfil.webp'
      titleAfter={t('a qualidade que você já conhece na escala que você precisa')}
      description={t("Esqueça a falta de material. Tenha a logística e as condições de carga que sua empresa precisa para dominar o mercado.")}
      productImage="/others/atacado-fast-sistemas-construtivos-1.webp"
      metrics={[
        {
          number: '+26',
          title: t('anos de história em Construção Leve')
        },
        {
          number: t('+1.5 Milhão'),
          title: t('m² de Drywall vendidos por mês')
        },
        {
          number: '+20.000',
          title: t('pedidos entregues todos os anos')
        }
      ]}
    />
    <Range />
    <LazySection minHeight="500px">
      <LazyProductDetailsSection 
      title={t("Mix de Produtos do Atacado")}
      imageProductFixed="/products/placa-de-drywall.webp"
      badgeProductFixed={t("Mais vendido")}
      titleProductFixed="Placa ST"
      ecommerceUrlFixed="https://shop.fastsistemasconstrutivos.com.br/produto/placa-st-13-0.60-m-x-2.00-m-placo"
      descriptionProductFixed={t("Placa de drywall padrão para paredes, forros e revestimentos, disponível em diversos tamanhos e espessuras.")}
      colorCompany="#dc0e28"
      carouselItems={[
        {
          id: 1,
          productId: 'placa-ru',
          imageProduct: '/products/placa-ru.webp',
          nameProduct: 'Placa RU',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-ru-13-1.80-m-placo',
          textBadge: 'Drywall',
          descriptionProduct: t('Placa de drywall resistente à umidade, ideal para áreas molhadas como banheiros e cozinhas.')
        },
        {
          id: 2,
          productId: 'placa-rf',
          imageProduct: '/products/placa-rf.webp',
          nameProduct: 'Placa RF',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-rf-13-1.80-m-placo',
          textBadge: 'Drywall',
          descriptionProduct: t('Placa de drywall resistente ao fogo, ideal para áreas que exigem maior proteção contra incêndios.')
        },
        {
          id: 3,
          productId: 'placa-glasroc',
          imageProduct: '/products/placa-glasroc.webp',
          nameProduct: 'Placa Glasroc',
          ecommerceUrl: 'https://shop.fastsistemasconstrutivos.com.br/produto/placa-glasroc-12.5-1.20-x-2.40-placo',
          textBadge: 'Drywall',
          descriptionProduct: t('Placa cimentícia para áreas externas e ambientes com alta exposição à umidade.')
        },
        {
          id: 4,
          productId: 'placa-performa',
          imageProduct: '/products/placa-performa.webp',
          nameProduct: 'Placa Performa',
          textBadge: 'Drywall',
          descriptionProduct: t('Placa de drywall de alto desempenho acústico e resistência mecânica superior.')
        },
        {
          id: 5,
          productId: 'la-de-vidro',
          imageProduct: '/products/la-de-vidro.webp',
          nameProduct: 'Lã de Vidro',
          textBadge: t('Isolamento'),
          descriptionProduct: t('Isolante termoacústico em lã de vidro para paredes, forros e coberturas.')
        },
        {
          id: 6,
          productId: 'la-de-pet',
          imageProduct: '/products/la-de-pet.webp',
          nameProduct: 'Lã de PET',
          textBadge: t('Isolamento'),
          descriptionProduct: t('Isolante acústico sustentável fabricado a partir de garrafas PET recicladas.')
        },
        {
          id: 7,
          productId: 'la-de-rocha',
          imageProduct: '/products/la-de-rocha.webp',
          nameProduct: 'Lã de Rocha',
          textBadge: t('Isolamento'),
          descriptionProduct: t('Isolante termoacústico mineral com alta resistência ao fogo.')
        },
        {
          id: 8,
          productId: 'aco-drywall',
          imageProduct: '/products/montante-drywall.webp',
          nameProduct: 'Aço para Drywall',
          textBadge: t('Estrutura'),
          descriptionProduct: t('Guias e montantes galvanizados para sistemas de drywall, disponíveis em diversos tamanhos.')
        },
        {
          id: 9,
          productId: 'aco-steel-frame',
          imageProduct: '/products/montante-steel-frame.webp',
          nameProduct: 'Aço para Steel Frame',
          textBadge: t('Estrutura'),
          descriptionProduct: t('Perfis metálicos galvanizados para construção em Steel Frame, com alta resistência e durabilidade.')
        }
      ]}
    />
    </LazySection>
<ContextualCta kind="wholesale" slot="after-products" />
    <LazySection minHeight="500px">
    <LazyBenefitsDetailsSection 
      imageProductFixed="/products/montante-steel-frame.webp"
      galeryItems={[
        {
          id: 1,
          image: '/others/atacado-fast-sistemas-construtivos-6.webp',
          alt: t('Materiais de construção em estoque')
        },
        {
          id: 2,
          image: '/others/atacado-fast-sistemas-construtivos-7.webp',
          alt: t('Entrega de materiais em atacado')
        },
        {
          id: 3,
          image: '/others/atacado-fast-sistemas-construtivos-10.webp',
          alt: t('Estrutura em steel frame')
        },
        {
          id: 4,
          image: '/others/atacado-fast-sistemas-construtivos-9.webp',
          alt: t('Projetos em grande escala')
        },
      ]}
      title={t("A estrutura que o seu crescimento exige")}
      benefits={[
        {
          id: 1,
          icon: PercentIcon,
          title: t('Viabilidade e escalabilidade para grandes projetos'),
          description: t('Condições comerciais de alta performance que garantem fôlego financeiro e a expansão sustentável da sua operação.')
        },
        {
          id: 2,
          icon: TruckIcon,
          title: t('Logística estratégica e entrega programada'),
          description: t('Distribuição inteligente para manter o ritmo do seu canteiro e garantir a produtividade total da sua equipe.')
        },
        {
          id: 3,
          icon: CubeIcon,
          title: t('Estoque garantido para qualquer escala de demanda'),
          description: t('Disponibilidade imediata do mix completo de produtos. A segurança de abastecimento que o seu projeto exige.')
        },
        {
          id: 4,
          icon: UsersIcon,
          title: t('Suporte técnico e consultoria especializada'),
          description: t('Inteligência aplicada ao dimensionamento e orçamento. Otimizamos seu projeto para máxima eficiência e zero desperdício.')
        },
      ]}
      colorCompany="#dc0e28"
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
  </>
}
