import type { NextConfig } from "next";

// CMS FAST: um código por publicação, para o cache de buscas (que a Vercel guarda entre
// publicações) não servir o conteúdo antigo do CMS. Os workers da build herdam o mesmo valor.
process.env.CMS_BUILD_ID ||= String(Date.now());

const githubPagesBasePath = (() => {
	// Ex: "/i-fast-sistemas-construtivos"
	const raw = process.env.NEXT_PUBLIC_BASE_PATH || "";
	if (!raw) return "";
	return raw.startsWith("/") ? raw : `/${raw}`;
})();

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const isProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
	output: "export",
	trailingSlash: true,
	// Remove console.logs em produção
	compiler: {
		removeConsole: process.env.NODE_ENV === "production",
	},
	images: {
		loader: "custom",
		imageSizes: [16, 32, 48, 96, 256],
		deviceSizes: [640, 828, 1200, 1920],
	},
	transpilePackages: ["next-image-export-optimizer"],
	experimental: {
		optimizePackageImports: [
			"framer-motion",
			"@phosphor-icons/react",
			"@phosphor-icons/react/dist/ssr",
			"swiper",
			"@emotion/react",
			"@emotion/styled",
			"gsap",
			"lenis",
		],
	},
	env: {
		nextImageExportOptimizer_imageFolderPath: "public",
		nextImageExportOptimizer_exportFolderPath: "out",
		nextImageExportOptimizer_quality: "75",
		nextImageExportOptimizer_storePicturesInWEBP: "true",
		nextImageExportOptimizer_exportFolderName: "nextImageExportOptimizer",
		nextImageExportOptimizer_generateAndUseBlurImages: "true",
	},
	// Headers de cache e segurança para assets estáticos
	async headers() {
		const securityHeaders = [
			{
				source: "/(.*)",
				headers: [
					{
						key: "X-Content-Type-Options",
						value: "nosniff",
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
					{
						key: "Permissions-Policy",
						value: "camera=(), microphone=(), geolocation=()",
					},
				],
			},
		];

		// Em DEV, não aplicar cache "immutable" para evitar chunks antigos (principalmente em outros dispositivos/origens).
		if (!isProduction) return securityHeaders;

		return [
			{
				source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff|woff2|ttf|otf)",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
			{
				source: "/:all*(js|css)",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
			...securityHeaders,
		];
	},
	...(isGitHubPages
		? {
				basePath: githubPagesBasePath,
				assetPrefix: githubPagesBasePath,
			}
		: {}),
};

export default nextConfig;