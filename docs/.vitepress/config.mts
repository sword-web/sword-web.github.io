import { defineConfig, type DefaultTheme } from "vitepress"

type Locale = "en" | "es"

const stableVersion = "0.7"
const devVersion = "dev"
const versions = [stableVersion, "0.6", devVersion]

type PageNode = {
	key: string
	path?: string
	collapsed?: boolean
	items?: PageNode[]
	versions?: string[]
}

const sidebarTree: PageNode[] = [
	{
		key: "first-steps",
		collapsed: false,
		items: [
			{ key: "intro", path: "introduction/" },
			{ key: "getting-started", path: "introduction/getting-started" },
			{ key: "comparison", path: "introduction/comparison" },
			{
				key: "application-types",
				path: "introduction/application-types",
			},
			{ key: "file-structure", path: "introduction/file-structure" },
			{
				key: "sword-cli",
				path: "introduction/sword-cli",
				versions: ["0.7", "dev"],
			},
		],
	},
	{
		key: "fundamental-concepts",
		collapsed: false,
		items: [
			{ key: "application", path: "fundamental-concepts/application" },
			{
				key: "configuration",
				path: "fundamental-concepts/configuration",
			},
			{ key: "modules", path: "fundamental-concepts/modules" },
			{
				key: "plugins",
				path: "fundamental-concepts/plugins",
				versions: ["0.7", "dev"],
			},
			{ key: "controllers", path: "fundamental-concepts/controllers" },
			{
				key: "dependency-injection",
				path: "fundamental-concepts/dependency-injection",
			},
			{ key: "interceptors", path: "fundamental-concepts/interceptors" },
			{
				key: "error-handling",
				path: "fundamental-concepts/error-handling",
			},
			{ key: "tracing", path: "fundamental-concepts/tracing" },
		],
	},
	{
		key: "practical-guides",
		collapsed: false,
		items: [
			{
				key: "web",
				collapsed: true,
				items: [
					{
						key: "web-configuration",
						path: "practical-guides/web/configuration",
					},
					{
						key: "web-controllers",
						path: "practical-guides/web/controllers",
					},
					{
						key: "web-request-flow",
						path: "practical-guides/web/request-flow",
					},
					{
						key: "web-request-structure",
						path: "practical-guides/web/request-structure",
					},
					{
						key: "web-data-validation",
						path: "practical-guides/web/data-validation",
					},
					{
						key: "web-response-handling",
						path: "practical-guides/web/response-handling",
					},
					{
						key: "web-error-handling",
						path: "practical-guides/web/error-handling",
					},
					{
						key: "web-interceptors",
						path: "practical-guides/web/interceptors",
					},
					{
						key: "web-streaming",
						path: "practical-guides/web/streaming",
					},
					{
						key: "web-openapi",
						path: "practical-guides/web/openapi",
					},
					{
						key: "web-access-logger",
						path: "practical-guides/web/access-logger",
					},
					{
						key: "web-layers",
						path: "practical-guides/web/layers",
						versions: ["0.7", "dev"],
					},
				],
			},
			{
				key: "socketio",
				collapsed: true,
				items: [
					{
						key: "socketio-configuration",
						path: "practical-guides/socketio/configuration",
					},
					{
						key: "socketio-controllers",
						path: "practical-guides/socketio/controllers",
					},
					{
						key: "socketio-event-handling",
						path: "practical-guides/socketio/event-handling",
					},
					{
						key: "socketio-data-validation",
						path: "practical-guides/socketio/data-validation",
					},
					{
						key: "socketio-acknowledgements",
						path: "practical-guides/socketio/acknowledgements",
					},
					{
						key: "socketio-interceptors",
						path: "practical-guides/socketio/interceptors",
					},
				],
			},
			{
				key: "grpc",
				collapsed: true,
				items: [
					{
						key: "grpc-fundamentals",
						path: "practical-guides/grpc/protocol-buffers",
					},
					{
						key: "grpc-configuration",
						path: "practical-guides/grpc/configuration",
					},
					{
						key: "grpc-controllers",
						path: "practical-guides/grpc/controllers",
					},
					{
						key: "grpc-errors",
						path: "practical-guides/grpc/grpc-errors",
					},
					{
						key: "grpc-interceptors",
						path: "practical-guides/grpc/interceptors",
					},
					{
						key: "grpc-streaming",
						path: "practical-guides/grpc/streaming",
					},
					{
						key: "grpc-clients",
						path: "practical-guides/grpc/clients",
					},
					{
						key: "grpc-access-logger",
						path: "practical-guides/grpc/access-logger",
					},
				],
			},
			{
				key: "events",
				collapsed: true,
				items: [
					{
						key: "events-handling",
						path: "practical-guides/events/handling-events",
					},
					{
						key: "events-memory",
						path: "practical-guides/events/memory/",
					},
					{
						key: "events-nats",
						path: "practical-guides/events/nats/",
					},
				],
			},
			{
				key: "jobs",
				collapsed: true,
				items: [
					{
						key: "jobs-controllers",
						path: "practical-guides/jobs/controllers",
					},
					{
						key: "jobs-scheduling",
						path: "practical-guides/jobs/scheduling",
					},
				],
			},
		],
	},
	{
		key: "complements",
		collapsed: true,
		items: [
			{
				key: "auto-layers",
				path: "complements/auto-layers",
				versions: ["0.6"],
			},
			{ key: "hot-reload", path: "complements/hot-reload" },
		],
	},
]

const labels: Record<Locale, Record<string, string>> = {
	en: {
		"first-steps": "Getting Started",
		"intro": "What is Sword?",
		"getting-started": "Getting Started",
		"file-structure": "File Structure",
		"comparison": "Comparison",

		"fundamental-concepts": "Fundamentals",
		"application-types": "Application Types",
		"application": "Application",
		"configuration": "Configuration",
		"modules": "Modules",
		"plugins": "Plugins",
		"controllers": "Controllers",
		"dependency-injection": "Dependency Injection",
		"interceptors": "Interceptors",
		"error-handling": "Error Handling",

		"practical-guides": "Practical Guides",
		"web": "Web",
		"web-configuration": "Configuration",
		"web-controllers": "Controllers",
		"web-request-flow": "Request Flow",
		"web-request-structure": "Request Structure",
		"web-data-validation": "Data Validation",
		"web-response-handling": "Response Handling",
		"web-error-handling": "Error Handling",
		"web-interceptors": "Interceptors",
		"web-streaming": "Streaming",
		"web-openapi": "Documentation",
		"web-access-logger": "Access Logger",
		"web-layers": "Tower Layers",
		"socketio": "Socket.IO",
		"socketio-configuration": "Configuration",
		"socketio-controllers": "Controllers",
		"socketio-event-handling": "Event Handling",
		"socketio-data-validation": "Data Validation",
		"socketio-acknowledgements": "Acknowledgements",
		"socketio-interceptors": "Interceptors",
		"grpc": "gRPC",
		"grpc-configuration": "Configuration",
		"grpc-controllers": "Controllers",
		"grpc-fundamentals": "Protocol Buffers",
		"grpc-errors": "Error Handling",
		"grpc-interceptors": "Interceptors",
		"grpc-streaming": "Streaming",
		"grpc-clients": "Clients",
		"grpc-access-logger": "Access Logger",
		"events": "Events",
		"events-handling": "Handling Events",
		"events-memory": "In-Memory",
		"events-nats": "NATS",
		"jobs": "Jobs",
		"jobs-controllers": "Controllers",
		"jobs-scheduling": "Scheduling",

		"complements": "Complements",
		"tracing": "Tracing & Logging",
		"auto-layers": "Built-in Tower Layers",
		"hot-reload": "Watch Mode & Hot Reload",
		"sword-cli": "Sword CLI",
	},
	es: {
		"first-steps": "Primeros pasos",
		"intro": "¿Qué es Sword?",
		"getting-started": "Iniciando",
		"file-structure": "Estructura de archivos",
		"comparison": "Comparación",

		"fundamental-concepts": "Fundamentos",
		"application-types": "Tipos de aplicación",
		"application": "Aplicación",
		"configuration": "Configuración",
		"modules": "Módulos",
		"plugins": "Plugins",
		"controllers": "Controladores",
		"dependency-injection": "Inyección de dependencias",
		"interceptors": "Interceptores",
		"error-handling": "Manejo de errores",

		"practical-guides": "Guías prácticas",
		"web": "Web",
		"web-configuration": "Configuración",
		"web-controllers": "Controladores",
		"web-request-flow": "El flujo de una solicitud",
		"web-request-structure": "Estructura de Request",
		"web-data-validation": "Validación de datos",
		"web-response-handling": "Manejo de respuestas",
		"web-error-handling": "Manejo de errores",
		"web-interceptors": "Interceptores",
		"web-streaming": "Streaming",
		"web-openapi": "Documentación",
		"web-access-logger": "Access Logger",
		"web-layers": "Layers de Tower",
		"socketio": "Socket.IO",
		"socketio-configuration": "Configuración",
		"socketio-controllers": "Controladores",
		"socketio-event-handling": "Manejo de eventos",
		"socketio-data-validation": "Validación de datos",
		"socketio-acknowledgements": "Acknowledgements",
		"socketio-interceptors": "Interceptores",
		"grpc": "gRPC",
		"grpc-configuration": "Configuración",
		"grpc-controllers": "Controladores",
		"grpc-fundamentals": "Protocol Buffers",
		"grpc-errors": "Manejo de Errores",
		"grpc-interceptors": "Interceptores",
		"grpc-streaming": "Streaming",
		"grpc-clients": "Clientes",
		"grpc-access-logger": "Access Logger",
		"events": "Eventos",
		"events-handling": "Manejo de eventos",
		"events-memory": "En memoria",
		"events-nats": "NATS",
		"jobs": "Jobs",
		"jobs-controllers": "Controladores",
		"jobs-scheduling": "Programación",

		"complements": "Complementos",
		"tracing": "Tracing y logging",
		"auto-layers": "Layers de Tower integradas",
		"hot-reload": "Modo Watch y Hot Reload",
		"sword-cli": "CLI",
	},
}

function buildSidebar(locale: Locale, version: string): DefaultTheme.SidebarItem[] {
	const build = (nodes: PageNode[]): DefaultTheme.SidebarItem[] =>
		nodes
			.filter((node) => !node.versions || node.versions.includes(version))
			.map((node) => ({
				text: labels[locale][node.key],
				...(node.path ? { link: `/${locale}/${version}/${node.path}` } : {}),
				...(node.items ? { items: build(node.items) } : {}),
				...(node.collapsed !== undefined ? { collapsed: node.collapsed } : {}),
			}))

	return build(sidebarTree)
}

function versionSidebars(locale: Locale): DefaultTheme.Sidebar {
	return Object.fromEntries(
		versions.map((version) => [`/${locale}/${version}/`, buildSidebar(locale, version)]),
	)
}

export default defineConfig({
	appearance: "dark",
	head: [
		["link", { rel: "icon", href: "/logo-squared.png" }],
		["meta", { name: "author", content: "Luciano Revillod" }],
		[
			"meta",
			{
				name: "keywords",
				content:
					"rust, framework, server, grpc, socket.io, events, jobs, axum, tokio, sword, documentation",
			},
		],
		["meta", { name: "theme-color", content: "#111111" }],
	],
	title: "Sword",
	titleTemplate: ":title · Sword",
	description: "Documentation for the Sword server application framework",
	base: "/",
	rewrites: (page) => {
		if (!page.startsWith("es/") && !page.startsWith("en/")) return page

		return page
			.split("/")
			.map((segment, index) => (index < 2 ? segment : segment.replace(/^\d+-/, "")))
			.join("/")
	},
	transformPageData(pageData) {
		const isDev =
			pageData.relativePath.startsWith("en/dev/") || pageData.relativePath.startsWith("es/dev/")

		if (!isDev) return

		pageData.frontmatter.head ??= []
		pageData.frontmatter.head.push(["meta", { name: "robots", content: "noindex" }])
	},
	locales: {
		en: {
			label: "English",
			lang: "en",
			link: "/en/",
			themeConfig: {
				logo: {
					dark: "/logo-new.png",
					light: "/logo-new-dark.png",
				},
				logoLink: { link: "/en/0.7/" },
				notFound: { link: "/en/0.7/" },
				nav: [
					{ text: "Home", link: "/en/0.7/" },
					{ text: "Changelog", link: "/en/changelog" },
					{
						text: "Examples",
						link: "https://github.com/sword-web/sword/tree/main/examples",
					},
				],
				sidebar: versionSidebars("en"),
			},
		},
		es: {
			label: "Español",
			lang: "es",
			link: "/es/",
			themeConfig: {
				logo: {
					dark: "/logo-new.png",
					light: "/logo-new-dark.png",
				},
				logoLink: { link: "/es/0.7/" },
				notFound: { link: "/es/0.7/" },
				nav: [
					{ text: "Inicio", link: "/es/0.7/" },
					{ text: "Novedades", link: "/es/changelog" },
					{
						text: "Ejemplos",
						link: "https://github.com/sword-web/sword/tree/main/examples",
					},
				],
				sidebar: versionSidebars("es"),
			},
		},
	},
	themeConfig: {
		siteTitle: "",
		logo: {
			dark: "/logo-new.png",
			light: "/logo-new-dark.png",
		},
		socialLinks: [{ icon: "github", link: "https://github.com/sword-web" }],
		aside: false,
	},
	markdown: {
		lineNumbers: true,
	},
})
