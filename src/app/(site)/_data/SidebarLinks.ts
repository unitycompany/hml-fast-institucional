import type { IconSvg } from "@/components/icons/Icon";
import {
	ShoppingCartIcon,
	StorefrontIcon,
	HandshakeIcon,
	BooksIcon,
	BookOpenIcon,
	ImagesIcon,
} from "@phosphor-icons/react/dist/ssr";
import { LogoEmail, LogoTelefone, LogoWhatsApp, SimboloFast } from "@/components/icons/LogosOficiais";
import { LINKS_GRUPO, MENU_PRINCIPAL, PAGINA_FRANQUEADO, visiveis } from "@/components/layout/_data/menuPrincipal";

/* Menu lateral (celular e tablet). Os grupos "O Grupo" e "Soluções" vêm do MENU_PRINCIPAL
   (components/layout/_data/menuPrincipal.ts) — edite lá para mudar cabeçalho e celular juntos. */

export type SidebarLinkItem = {
	label: string;
	/** opcional: cor/tema do item (use como chave; o estilo você decide no componente) */
	colorKey?: string;
	href: string;
	/** chave simples pra você filtrar/selecionar por categoria */
	filterKey: string;
    description?: string;
    icon?: IconSvg;
    /** se true, o ícone aparece dentro de um bloco quadrado (logos dos canais de contato) */
    iconeEmBloco?: boolean;
    /** se true, abre em nova aba */
    targetBlank?: boolean;
};

export type SidebarLinkCategory = {
	title: string;
	filterKey: string;
	items: SidebarLinkItem[];
};

const doMenu: SidebarLinkCategory[] = MENU_PRINCIPAL
	.filter((e) => e.itens && visiveis(e.itens).length)
	.map((e) => ({
		title: e.label,
		filterKey: e.id,
		items: visiveis(e.itens!).map((i) => ({
			label: i.label,
			description: i.descricao,
			href: i.href,
			filterKey: i.id,
			colorKey: i.colorKey,
			icon: i.icon,
			targetBlank: /^https?:/.test(i.href),
		})),
	}));

const explore: SidebarLinkCategory = {
	title: "Explore",
	filterKey: "explore",
	items: visiveis([
		{ label: "Loja online", description: "Compre pelo nosso catálogo", href: LINKS_GRUPO.lojaOnline, filterKey: "loja-online", colorKey: "#DC2626", icon: ShoppingCartIcon, targetBlank: true },
		{ label: "Nossas Lojas", description: "Encontre a loja mais próxima", href: "/lojas", filterKey: "lojas", colorKey: "#0D9488", icon: StorefrontIcon },
		{ label: "Seja um Franqueado", description: "Fast Loja e Steel Conecta", href: PAGINA_FRANQUEADO, filterKey: "franqueado", colorKey: "#0F766E", icon: HandshakeIcon },
		{ label: "Blog", description: "Artigos e dicas sobre construção a seco", href: "/blog", filterKey: "biblioteca", colorKey: "#B45309", icon: BooksIcon },
		{ label: "Biblioteca", description: "Materiais técnicos sobre construção a seco", href: "/biblioteca", filterKey: "biblioteca-tecnica", colorKey: "#92400E", icon: BookOpenIcon },
		{ label: "Cases", description: "Obras realizadas", href: MENU_PRINCIPAL.find((e) => e.id === "cases")?.href ?? "", filterKey: "cases", colorKey: "#64748B", icon: ImagesIcon },
	]),
};

export const SIDEBAR_LINKS: SidebarLinkCategory[] = [
	...doMenu,
	explore,
	{
		title: "Contato",
		filterKey: "contato-info",
		items: [
			{
				label: "Saber mais",
				description: "Fale com nossa equipe",
				href: "/contato",
				filterKey: "contato",
				colorKey: "#2E3338",
				icon: SimboloFast,
				iconeEmBloco: true,
			},
			{
				label: "WhatsApp",
				description: "Fale conosco pelo WhatsApp",
				href: `https://wa.me/5521992882282?text=${encodeURIComponent("Olá! Acessei o menu do site da Fast Sistemas Construtivos e gostaria de mais informações. Podem me atender?")}`,
				filterKey: "whatsapp",
				colorKey: "#25D366",
				icon: LogoWhatsApp,
				iconeEmBloco: true,
			},
			{
				label: "+55 (21) 99288-2282",
				description: "Ligue para nossa equipe",
				href: "tel:+5521992882282",
				filterKey: "telefone",
				colorKey: "#22B14C",
				icon: LogoTelefone,
				iconeEmBloco: true,
			},
			{
				label: "E-mail",
				description: "Envie um e-mail para nós",
				href: "mailto:atendimento@fastsistemasconstrutivos.com.br",
				filterKey: "email",
				colorKey: "#0A6CFF",
				icon: LogoEmail,
				iconeEmBloco: true,
			},
		],
	},
];

export default SIDEBAR_LINKS;
