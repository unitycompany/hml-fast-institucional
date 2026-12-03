import type { IconSvg } from "@/components/icons/Icon";
import {
    ArticleIcon,
    BookOpenIcon,
    BrowserIcon,
    BuildingOfficeIcon,
    CalculatorIcon,
    CheckerboardIcon,
    CookieIcon,
    CubeIcon,
    CubeTransparentIcon,
    EarSlashIcon,
    EnvelopeOpenIcon,
    FacebookLogoIcon,
    FireIcon,
    GearIcon,
    GridFourIcon,
    HouseLineIcon,
    HouseSimpleIcon,
    InstagramLogoIcon,
    KeyholeIcon,
    LeafIcon,
    LinkedinLogoIcon,
    MapTrifoldIcon,
    MountainsIcon,
    PackageIcon,
    PaintBucketIcon,
    ParallelogramIcon,
    PhoneCallIcon,
    PhoneIcon,
    RowsIcon,
    ScrollIcon,
    ShieldCheckIcon,
    ShoppingCartIcon,
    SpeakerSlashIcon,
    SquareHalfIcon,
    SquaresFourIcon,
    ListDashesIcon,
    StackSimpleIcon,
    StarIcon,
    StorefrontIcon,
    WallIcon,
    WavesIcon,
    WaveSawtoothIcon,
    WaveSquareIcon,
    WhatsappLogoIcon,
    WindowsLogoIcon,
    YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ECOSSISTEMA, INSTITUCIONAL, LINKS_GRUPO, MENU_PRINCIPAL, PAGINA_FRANQUEADO, visiveis, type MenuItem } from "./menuPrincipal";
import { BooksIcon, HandshakeIcon, HeartIcon, ImagesIcon } from "@phosphor-icons/react/dist/ssr";

export type FooterSocialLink = {
    href: string;
    icon: IconSvg;
    label: string;
    colorKey?: string;
};

export const FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
    { href: "https://www.facebook.com/fastdrywalloficial", icon: FacebookLogoIcon, label: "Facebook", colorKey: "#1877F2" },
    { href: "https://www.instagram.com/fastsistemasconstrutivo/", icon: InstagramLogoIcon, label: "Instagram", colorKey: "#E4405F" },
    { href: "https://www.youtube.com/@fastsistemasconstrutivos", icon: YoutubeLogoIcon, label: "YouTube", colorKey: "#FF0000" },
    { href: "https://www.linkedin.com/company/fast-drywall-steel-frame/", icon: LinkedinLogoIcon, label: "LinkedIn", colorKey: "#0A66C2" },
];

export type FooterMenuItem = {
    label: string;
    href: string;
    icon?: IconSvg;
    colorKey?: string;
    targetBlank?: boolean;
};

export type FooterMenuSection = {
    title: string;
    items: FooterMenuItem[];
};

// Os dados ficam em português; a mensagem pronta do WhatsApp é traduzida na renderização. Em português devolve o href intacto.
export function hrefTraduzido(href: string, t: (pt: string) => string, rota: (href: string) => string): string {
    const marca = "?text=";
    const i = href.indexOf(marca);
    if (!href.startsWith("https://wa.me/") || i === -1) return rota(href);
    const mensagem = decodeURIComponent(href.slice(i + marca.length));
    const traduzida = t(mensagem);
    return traduzida === mensagem ? href : `${href.slice(0, i + marca.length)}${encodeURIComponent(traduzida)}`;
}

// Rodapé institucional: informações da empresa + links para as empresas do ecossistema.
// Políticas ficam na linha final do rodapé (Footer.tsx). Item com href "" não aparece,
// exceto no Ecossistema, onde a empresa aparece como texto até ganhar link.
const paraRodape = (itens: MenuItem[], manterSemLink = false): FooterMenuItem[] =>
    (manterSemLink ? itens : visiveis(itens)).map((i) => ({
        label: i.label, href: i.href, icon: i.icon ?? ArticleIcon, colorKey: i.colorKey ?? "#64748B", targetBlank: /^https?:/.test(i.href),
    }));

export const FOOTER_MENUS: FooterMenuSection[] = [
    {
        title: "Grupo Fast",
        items: paraRodape([
            { id: "rod_cultura", label: "Nossa Cultura", href: "/sobre", icon: HeartIcon, colorKey: "#DC2626" },
            { id: "rod_lojas", label: "Nossas Lojas", href: "/lojas", icon: StorefrontIcon, colorKey: "#0D9488" },
            { id: "rod_franqueado", label: "Seja um Franqueado", href: PAGINA_FRANQUEADO, icon: HandshakeIcon, colorKey: "#0F766E" },
            { id: "rod_biblioteca", label: "Blog", href: "/blog", icon: BooksIcon, colorKey: "#B45309" },
            { id: "rod_biblioteca_tecnica", label: "Biblioteca", href: "/biblioteca", icon: BookOpenIcon, colorKey: "#92400E" },
            { id: "rod_cases", label: "Cases", href: MENU_PRINCIPAL.find((e) => e.id === "cases")?.href ?? "", icon: ImagesIcon, colorKey: "#64748B" },
        ]),
    },
    { title: "Ecossistema", items: paraRodape(ECOSSISTEMA, true) },
    {
        title: "Atendimento",
        items: [
            ...paraRodape(INSTITUCIONAL.filter((i) => i.id === "inst_fale_conosco" || i.id === "inst_trabalhe_conosco")),
            {
                label: "WhatsApp",
                href: `https://wa.me/5521992882282?text=${encodeURIComponent("Olá! Vi o contato da Fast no rodapé do site e gostaria de tirar uma dúvida. Podem me ajudar?")}`,
                icon: WhatsappLogoIcon,
                colorKey: "#16A34A",
                targetBlank: true,
            },
            { label: "+55 (21) 99288-2282", href: "tel:+5521992882282", icon: PhoneIcon, colorKey: "#22C55E", targetBlank: true },
            { label: "E-mail", href: "mailto:atendimento@fastsistemasconstrutivos.com.br", icon: EnvelopeOpenIcon, colorKey: "#4ADE80", targetBlank: true },
            { label: "Loja online", href: LINKS_GRUPO.lojaOnline, icon: ShoppingCartIcon, colorKey: "#DC2626", targetBlank: true },
        ],
    },
];

/* Links da linha final do rodapé */
export const FOOTER_POLITICAS = [
    { label: "Privacidade", href: "/politicas/privacidade" },
    { label: "Termos de uso", href: "/politicas/termos" },
    { label: "Cookies", href: "/politicas/cookies" },
    { label: "LGPD", href: "/politicas/lgpd" },
    { label: "Segurança", href: "/politicas/seguranca" },
];
