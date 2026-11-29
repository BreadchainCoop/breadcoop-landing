/**
 * Single source of truth for the Services page: the service cards, the
 * offerings, the FAQ, their schema.org JSON-LD and /llms.txt are all built
 * from this file. Edit copy and prices here.
 *
 * Service slugs are shared with the docs Portfolio (`services` frontmatter in
 * bread-docs src/content/docs/portfolio/), so the two sites link both ways.
 */

export const SITE_URL = "https://bread.coop";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PORTFOLIO_URL = "https://docs.bread.coop/portfolio/";

export type ChipColor = "orange" | "jade" | "blue";

/** Portfolio entries on docs.bread.coop, keyed by their page slug. */
export const PORTFOLIO = {
	"kohaku-extension": "Kohaku Extension",
	"shared-visions-our-coop": "Shared Visions: O.U.R. COOP",
	"solidarity-fund": "$BREAD & the Solidarity Fund",
	stacks: "Stacks",
	"gas-killer": "Gas Killer",
	"eigenlayer-avs": "EigenLayer AVS infrastructure",
	coopstable: "Coopstable",
	"crowdstake-fun": "crowdstake.fun",
	"safety-net": "Safety Net",
	sigstack: "Sigstack",
	"labor-fun": "labor.fun",
	"telegram-onramp-bots": "Telegram on-ramp bots",
	"mutualaid-fun": "mutualaid.fun",
	etherform: "Etherform",
	keepers: "keepers",
	"events-workshops": "Events & workshops",
} as const;

export type PortfolioSlug = keyof typeof PORTFOLIO;

export const portfolioUrl = (slug: PortfolioSlug) => `${PORTFOLIO_URL}${slug}/`;

export type Service = {
	/** Stable id, shared with the docs portfolio `services` field */
	slug: string;
	/** Search-friendly name: card heading and schema.org name */
	name: string;
	/** Short area label shown as the card chip */
	chip: string;
	chipColor: ChipColor;
	/** One or two sentences: the problem it solves */
	summary: string;
	/** What the client gets */
	deliverables: string[];
	/** schema.org serviceType */
	serviceType: string;
	/** Related docs.bread.coop/portfolio entries */
	portfolio: PortfolioSlug[];
};

export const SERVICES: Service[] = [
	{
		slug: "smart-contract-development",
		name: "Smart Contract Development",
		chip: "Solidity · Soroban",
		chipColor: "orange",
		summary:
			"Secure, tested contracts for EVM chains and Stellar, including shared-security and AVS infrastructure. Every repo ships with automated tests, upgrade-safety checks and deployment pipelines, plus keepers that run scheduled contract jobs so nothing stalls.",
		deliverables: [
			"Audit-ready contracts",
			"CI/CD pipeline",
			"Deployment scripts",
			"Keeper automation",
		],
		serviceType: "Smart contract development",
		portfolio: [
			"gas-killer",
			"eigenlayer-avs",
			"crowdstake-fun",
			"etherform",
			"keepers",
			"coopstable",
		],
	},
	{
		slug: "stablecoins-community-finance",
		name: "Stablecoins & Community Finance Protocols",
		chip: "Money for groups",
		chipColor: "jade",
		summary:
			"Money tools built for groups: yield-backed stablecoins, community currencies, savings circles, shared funding pools and mutual-aid funds. We design the economics and build the contracts and apps.",
		deliverables: [
			"Protocol design",
			"Smart contracts",
			"A working app",
			"Live deployment",
		],
		serviceType: "Stablecoin and DeFi protocol development",
		portfolio: [
			"shared-visions-our-coop",
			"solidarity-fund",
			"coopstable",
			"stacks",
			"crowdstake-fun",
			"safety-net",
			"mutualaid-fun",
		],
	},
	{
		slug: "web3-app-design-frontend",
		name: "Web3 App Design & Frontend",
		chip: "Web · Mobile",
		chipColor: "blue",
		summary:
			"Wallets, dApps and mobile apps people can actually use. Research, UX and visual design, then a fast, accessible frontend wired to your contracts.",
		deliverables: [
			"User research",
			"UX flows",
			"UI design",
			"Production web and mobile frontend",
		],
		serviceType: "Web3 app design and frontend development",
		portfolio: ["kohaku-extension", "stacks", "safety-net"],
	},
	{
		slug: "messaging-bots-ai-assistants",
		name: "Private Messaging Bots & AI Assistants",
		chip: "Signal · Telegram · Slack",
		chipColor: "orange",
		summary:
			"Bots and AI assistants that work inside Signal, Telegram, Slack and Discord, where your community already talks, from AI helpers to fiat on-ramps. Private by design: hosted in secure enclaves where it matters.",
		deliverables: [
			"Bot design",
			"Build",
			"Hosting setup",
			"Admin tools",
		],
		serviceType: "Chatbot and AI assistant development",
		portfolio: ["sigstack", "labor-fun", "telegram-onramp-bots"],
	},
	{
		slug: "workshops-technical-writing",
		name: "Workshops & Technical Writing",
		chip: "Teach · Explain",
		chipColor: "jade",
		summary:
			"Training for your team, sessions for your community and documentation that explains the work clearly.",
		deliverables: [
			"Workshops",
			"Webinars",
			"Docs sites",
			"User guides and explainers",
		],
		serviceType: "Technical training and documentation",
		portfolio: ["events-workshops", "shared-visions-our-coop"],
	},
];

export type Offering = {
	slug: string;
	name: string;
	/** Duration / structure */
	format: string;
	bestFor: string;
	includes: string[];
	/**
	 * Placeholder prices, to be edited. `unit` "month" renders "/month";
	 * "project" renders as a starting price.
	 */
	price?: { from: number; currency: "USD"; unit: "month" | "project" };
	priceNote?: string;
};

export const OFFERINGS: Offering[] = [
	{
		slug: "discovery-sprint",
		name: "Discovery Sprint",
		format: "2 weeks, fixed fee",
		bestFor:
			"An idea that needs shaping before anyone commits to a build.",
		includes: [
			"Requirements and user research",
			"Technical architecture",
			"Clickable prototype",
			"Fixed quote for the build",
		],
		price: { from: 8000, currency: "USD", unit: "project" },
		priceNote: "Credited toward a Project Build",
	},
	{
		slug: "project-build",
		name: "Project Build",
		format: "Fixed scope, paid by milestone",
		bestFor:
			"A defined product, a protocol launch or an app ready to be built.",
		includes: [
			"Design and development",
			"Testing and deployment",
			"Handover docs",
			"A support window after launch",
		],
		price: { from: 25000, currency: "USD", unit: "project" },
		priceNote: "Quoted after discovery",
	},
	{
		slug: "ongoing-team",
		name: "Ongoing Team",
		format: "Monthly, 3-month minimum",
		bestFor:
			"Teams that need continuous design and development capacity.",
		includes: [
			"A dedicated pod",
			"A regular delivery rhythm",
			"Roadmap planning",
			"Maintenance",
		],
		price: { from: 12000, currency: "USD", unit: "month" },
	},
];

export const formatPrice = (price: NonNullable<Offering["price"]>) =>
	`From ${new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: price.currency,
		maximumFractionDigits: 0,
	}).format(price.from)}${price.unit === "month" ? "/month" : ""}`;

export const PRINCIPLES = [
	{
		title: "Open source by default",
		description: "You own the code, and your community can verify it.",
	},
	{
		title: "No hourly billing",
		description: "Work is scoped and priced up front.",
	},
	{
		title: "One team",
		description:
			"Engineers, designers and strategists from the cooperative, not subcontractors.",
	},
];

export const FAQ = [
	{
		question: "How much does a project cost?",
		answer:
			"It depends on scope. Every build starts with a fixed quote, usually after a Discovery Sprint.",
	},
	{
		question: "Who owns the code?",
		answer:
			"You do. We publish under an open-source licence unless we agree otherwise.",
	},
	{
		question: "How long does a build take?",
		answer:
			"Weeks to months, depending on scope. A focused integration can ship in weeks; protocol and product builds usually run a season or more. Every engagement gets a fixed quote after discovery.",
	},
	{
		question: "Do you work with organisations outside crypto?",
		answer:
			"Yes. We build for cooperatives, NGOs and cultural organisations, such as a euro-backed community currency for an artists' cooperative funded by Creative Europe. Blockchain is a tool, not a requirement.",
	},
];

/** schema.org JSON-LD for the Services page, built from the data above. */
export function servicesJsonLd() {
	const serviceLd = (service: Service) => ({
		"@type": "Service",
		"@id": `${SITE_URL}/services#${service.slug}`,
		name: service.name,
		description: service.summary,
		serviceType: service.serviceType,
		provider: { "@id": ORGANIZATION_ID },
		areaServed: "Worldwide",
		url: `${SITE_URL}/services#${service.slug}`,
	});

	const catalog = {
		"@context": "https://schema.org",
		"@type": "OfferCatalog",
		"@id": `${SITE_URL}/services#catalog`,
		name: "Bread Cooperative services",
		provider: { "@id": ORGANIZATION_ID },
		itemListElement: [
			...SERVICES.map((service) => ({
				"@type": "Offer",
				itemOffered: serviceLd(service),
			})),
			// Only offerings with a price become Offers
			...OFFERINGS.filter((o) => o.price).map((offering) => ({
				"@type": "Offer",
				"@id": `${SITE_URL}/services#${offering.slug}`,
				name: offering.name,
				description: offering.bestFor,
				seller: { "@id": ORGANIZATION_ID },
				itemOffered: SERVICES.map((s) => ({
					"@id": `${SITE_URL}/services#${s.slug}`,
				})),
				priceSpecification: {
					"@type": "UnitPriceSpecification",
					minPrice: offering.price!.from,
					priceCurrency: offering.price!.currency,
					...(offering.price!.unit === "month"
						? { unitText: "MONTH" }
						: {}),
				},
			})),
		],
	};

	const faq = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: FAQ.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: { "@type": "Answer", text: item.answer },
		})),
	};

	return [catalog, faq];
}

/** Markdown summary of the services for /llms.txt */
export function servicesMarkdown() {
	const services = SERVICES.map(
		(s) =>
			`- **${s.name}**: ${s.summary} Related work: ${s.portfolio
				.map((p) => `[${PORTFOLIO[p]}](${portfolioUrl(p)})`)
				.join(", ")}.`,
	);
	const offerings = OFFERINGS.map(
		(o) =>
			`- **${o.name}** (${o.format})${o.price ? `, ${formatPrice(o.price).toLowerCase()}` : ""}: ${o.bestFor}`,
	);
	return [
		"## Services",
		"",
		...services,
		"",
		"## How we work",
		"",
		...offerings,
	].join("\n");
}
