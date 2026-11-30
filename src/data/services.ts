/**
 * Single source of truth for bread.coop/services and its category pages
 * (/services/<category>): the category and service cards, the service modals,
 * the engagement offers, the FAQ, their schema.org JSON-LD and /llms.txt are
 * all built from this file. Edit copy and prices here.
 *
 * Model: four service categories, each holding the services we provide. Each
 * service is delivered through one or more engagement offers (Discovery,
 * Project Build, Retainer), or has its own pricing.
 *
 * Category slugs are shared with the docs Portfolio (`services` frontmatter in
 * bread-docs src/content/docs/portfolio/), so the two sites link both ways.
 */

export const SITE_URL = "https://bread.coop";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const CATALOG_ID = `${SITE_URL}/services#catalog`;
export const PORTFOLIO_URL = "https://docs.bread.coop/portfolio/";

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

export type CategorySlug =
	| "software-smart-contracts"
	| "community-finance"
	| "websites-apps-content"
	| "advisory-education-support";

export type EngagementSlug = "discovery" | "project-build" | "retainer";

/** schema.org types a category's services produce (`serviceOutput`). */
export type OutputType =
	| "SoftwareSourceCode"
	| "SoftwareApplication"
	| "WebSite"
	| "WebApplication"
	| "MobileApplication"
	| "CreativeWork";

export type ServiceSection = {
	/** Optional sub-heading, for services with more than one group of items */
	heading?: string;
	/** Who this group is for (schema.org `audience`) */
	audience?: string;
	items: { name: string; description: string }[];
};

export type Service = {
	/** Stable id: the modal's #hash and the schema.org @id fragment */
	slug: string;
	/** Search-friendly name: card heading and schema.org name */
	name: string;
	/** Short label above the card heading */
	kicker: string;
	/** Modal heading, when it should differ from the name */
	headline?: string;
	/** One sentence for the card */
	summary: string;
	/** Opening paragraph of the modal, and the schema.org description */
	intro: string;
	sections: ServiceSection[];
	/** How sessions run, when that matters (e.g. "1:1 or small group") */
	format?: string;
	/** Engagement offers this service is delivered through, or its own pricing */
	delivery: EngagementSlug[] | { pricing: string };
	/** Related docs.bread.coop/portfolio entries */
	portfolio: PortfolioSlug[];
	/** Call-to-action label; defaults to "Start a project" */
	cta?: string;
};

export type ServiceCategory = {
	slug: CategorySlug;
	name: string;
	kicker: string;
	summary: string;
	/** schema.org `category` */
	category: string;
	/** Omitted where the deliverable is the work itself, not an artefact */
	serviceOutput?: OutputType[];
	/** Categories whose work this one coordinates (schema.org `isRelatedTo`) */
	relatedTo?: CategorySlug[];
	services: Service[];
};

export type Engagement = {
	slug: EngagementSlug;
	name: string;
	/** Engagement type, e.g. "Project-based" */
	kind: string;
	bestFor: string;
	/** Starting price */
	price: {
		from: number;
		currency: "USD";
		per?: "month";
		minimumMonths?: number;
	};
	duration: string;
	payment: string;
	includes: string[];
	outcome: string;
	leadsTo?: EngagementSlug;
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
	{
		slug: "software-smart-contracts",
		name: "Software & Smart Contract Development",
		kicker: "Software",
		summary: "Smart contracts, protocol infrastructure and chat assistants, delivered as tested, open-source code you own.",
		category: "Software development",
		serviceOutput: ["SoftwareSourceCode", "SoftwareApplication"],
		services: [
			{
				slug: "smart-contract-development",
				name: "Smart Contract Development",
				kicker: "Solidity · Soroban",
				summary: "Secure, tested smart contracts for EVM chains and Stellar, deployed and kept running.",
				intro: "We write, test and deploy smart contracts for Ethereum and other EVM chains, and Soroban contracts on Stellar. Every repo ships with automated tests and a deployment pipeline, and is open source by default.",
				sections: [
					{
						items: [
							{
								name: "Contract development",
								description: "Solidity for EVM chains such as Ethereum, Gnosis, Celo and Polygon, and Soroban for Stellar.",
							},
							{
								name: "Testing and CI",
								description: "Tests, coverage, static analysis and upgrade-safety checks on every change, using our open-source Etherform workflows.",
							},
							{
								name: "Deployment and operations",
								description: "Verified deployments across chains, and automation that runs scheduled contract functions.",
							},
						],
					},
				],
				delivery: ["project-build", "retainer"],
				portfolio: [
					"coopstable",
					"crowdstake-fun",
					"safety-net",
					"etherform",
					"keepers",
				],
			},
			{
				slug: "avs-development",
				name: "EigenLayer AVS Development",
				kicker: "Restaking · Rust",
				summary: "Actively validated services on EigenLayer, from the contracts to the operator software.",
				intro: "We build actively validated services (AVSs) that use EigenLayer's shared security: the onchain contracts, the operator node software, and the signature aggregation that connects them.",
				sections: [
					{
						items: [
							{
								name: "AVS contracts",
								description: "Service and verification contracts, including BLS and ECDSA signature checks.",
							},
							{
								name: "Operator software",
								description: "Rust node software that does the offchain work and signs the result.",
							},
							{
								name: "Offchain compute",
								description: "Running heavy computation offchain and settling it onchain, as in Gas Killer's gas savings of up to 99%.",
							},
						],
					},
				],
				delivery: ["project-build", "retainer"],
				portfolio: ["gas-killer", "eigenlayer-avs"],
			},
			{
				slug: "chatbot-ai-assistant-development",
				name: "Chatbot & AI Assistant Development",
				kicker: "Signal · Telegram · Slack · Discord",
				summary: "Bots and AI assistants that work inside the chat apps your community already uses.",
				intro: "We build bots and AI assistants for Signal, Telegram, Slack and Discord, so your community gets help where it already talks. Where privacy matters, they run in trusted execution environments that even their operators can't read.",
				sections: [
					{
						items: [
							{
								name: "AI assistants",
								description: "Assistants with shared memory and a knowledge base for your organisation.",
							},
							{
								name: "Utility bots",
								description: "Transcription, translation, payments and fiat on-ramps inside a chat.",
							},
							{
								name: "Private hosting",
								description: "Hosting in trusted execution environments (TEEs), verifiable from the chat.",
							},
						],
					},
				],
				delivery: ["project-build", "retainer"],
				portfolio: ["sigstack", "labor-fun", "telegram-onramp-bots"],
			},
		],
	},
	{
		slug: "community-finance",
		name: "Community Finance Infrastructure",
		kicker: "Community finance",
		summary: "We coordinate the design and build of solidarity finance tools: the economics, the governance, and the software and apps that run them.",
		category: "Development service",
		relatedTo: ["software-smart-contracts", "websites-apps-content"],
		services: [
			{
				slug: "money-system-design",
				name: "Money System Design",
				kicker: "Economics · Governance",
				summary: "Deciding how your community's money is issued, backed, earned and allocated, before anything is built.",
				intro: "Every community finance tool starts with design decisions: who can issue money, what backs it, where the yield goes and who decides. We work through those choices with you and leave you with a design you can build.",
				sections: [
					{
						items: [
							{
								name: "Economic design",
								description: "Issuance, backing, yield and fees, modelled for your community.",
							},
							{
								name: "Governance design",
								description: "Who decides, how votes work, and how decisions are carried out onchain.",
							},
							{
								name: "Build plan",
								description: "An architecture and a quote for building it.",
							},
						],
					},
				],
				delivery: ["discovery", "project-build"],
				portfolio: ["solidarity-fund", "shared-visions-our-coop"],
			},
			{
				slug: "stablecoin-community-currency-development",
				name: "Stablecoin & Community Currency Development",
				kicker: "Stablecoins",
				summary: "Yield-backed stablecoins and community currencies, from the contracts to the app people use.",
				intro: "We build stablecoins and community currencies whose collateral earns yield for the community, while holders keep their principal.",
				sections: [
					{
						items: [
							{
								name: "Currency contracts",
								description: "Minting, redemption, peg and collateral management.",
							},
							{
								name: "Yield distribution",
								description: "Sending collateral yield to members, projects or a treasury on a schedule.",
							},
							{
								name: "Apps and on-ramps",
								description: "Wallet flows, and ways to move between local money and the currency.",
							},
						],
					},
				],
				delivery: ["project-build"],
				portfolio: [
					"solidarity-fund",
					"coopstable",
					"shared-visions-our-coop",
					"telegram-onramp-bots",
				],
			},
			{
				slug: "community-funding-participatory-budgeting",
				name: "Community Funding & Participatory Budgeting",
				kicker: "Collaborative finance",
				summary: "Shared funding pools where members decide together where the money goes.",
				intro: "We build tools for groups to pool money and decide together how to spend it. Deposits can stay withdrawable while only the interest is allocated.",
				sections: [
					{
						items: [
							{
								name: "Funding pools",
								description: "Crowdfunding from interest: members keep their deposits, and the yield funds shared goals.",
							},
							{
								name: "Participatory budgeting",
								description: "Member voting on allocations, including quadratic voting.",
							},
							{
								name: "Distribution",
								description: "Automatic payouts to projects each cycle.",
							},
						],
					},
				],
				delivery: ["project-build"],
				portfolio: [
					"solidarity-fund",
					"crowdstake-fun",
					"shared-visions-our-coop",
				],
			},
			{
				slug: "savings-circles-mutual-aid",
				name: "Savings Circles & Mutual Aid Funds",
				kicker: "Collaborative finance",
				summary: "Savings circles, safety nets and mutual aid funds, with the group's rules written into contracts.",
				intro: "Savings circles and mutual aid funds run on trust. We write the group's rules into smart contracts, so no single person holds the pot and members anywhere can take part.",
				sections: [
					{
						items: [
							{
								name: "Savings circles",
								description: "Members pay in on a schedule and take turns receiving the pot (ROSCAs).",
							},
							{
								name: "Safety nets",
								description: "Shared funds for sickness or loss of work, based on the Dutch broodfonds model.",
							},
							{
								name: "Mutual aid tools",
								description: "Local-first tools for running mutual aid.",
							},
						],
					},
				],
				delivery: ["project-build"],
				portfolio: ["stacks", "safety-net", "mutualaid-fun"],
			},
		],
	},
	{
		slug: "websites-apps-content",
		name: "Websites, Mobile Apps & Content",
		kicker: "Web & content",
		summary: "The parts people see and use: design, websites, web and mobile apps, and the docs that explain them.",
		category: "Web and content production",
		serviceOutput: [
			"WebSite",
			"WebApplication",
			"MobileApplication",
			"CreativeWork",
		],
		services: [
			{
				slug: "ux-ui-design",
				name: "UX & UI Design",
				kicker: "Research · Design",
				summary: "User research, interaction design and visual design for products people can actually use.",
				intro: "We research how people will use your product, then design the flows and interfaces, and test them with prototypes before they're built.",
				sections: [
					{
						items: [
							{
								name: "User research",
								description: "Interviews and testing with the people who'll use the product.",
							},
							{
								name: "Interaction design and prototypes",
								description: "Flows and clickable prototypes.",
							},
							{
								name: "Visual design and design systems",
								description: "Interfaces and reusable components.",
							},
						],
					},
				],
				delivery: ["discovery", "project-build", "retainer"],
				portfolio: ["kohaku-extension", "stacks"],
			},
			{
				slug: "website-web-app-development",
				name: "Website & Web App Development",
				kicker: "Web",
				summary: "Fast, accessible websites and web apps, wired to your contracts.",
				intro: "We build websites and web apps, including wallets and dApps, that load fast, work for everyone and connect to your contracts.",
				sections: [
					{
						items: [
							{
								name: "Websites",
								description: "Project and organisation sites.",
							},
							{
								name: "Web apps and dApps",
								description: "Apps connected to your contracts and wallets.",
							},
							{
								name: "Wallet interfaces",
								description: "Wallet flows, including privacy features.",
							},
						],
					},
				],
				delivery: ["project-build", "retainer"],
				portfolio: ["kohaku-extension", "crowdstake-fun", "safety-net"],
			},
			{
				slug: "mobile-app-development",
				name: "Mobile App Development",
				kicker: "iOS · Android · MiniPay",
				summary: "Mobile apps and mini apps for the phones your community already uses.",
				intro: "We build mobile apps, and mini apps that run inside MiniPay and Telegram, so people can use your tools without a desktop.",
				sections: [
					{
						items: [
							{
								name: "Mobile apps",
								description: "Apps for iOS and Android.",
							},
							{
								name: "Mini apps",
								description: "Apps that run inside MiniPay and Telegram.",
							},
						],
					},
				],
				delivery: ["project-build", "retainer"],
				portfolio: ["stacks", "crowdstake-fun"],
			},
			{
				slug: "documentation-technical-writing",
				name: "Documentation & Technical Writing",
				kicker: "Docs · Guides",
				summary: "Docs sites, user guides and explainers that make your project understandable.",
				intro: "We write and build documentation for the people who use and build on your project, and explainers for everyone else.",
				sections: [
					{
						items: [
							{
								name: "Docs sites",
								description: "Documentation sites, with a CMS your team can edit.",
							},
							{
								name: "User guides",
								description: "Step-by-step guides for your users.",
							},
							{
								name: "Explainers",
								description: "Articles and copy that explain the work clearly.",
							},
						],
					},
				],
				delivery: ["project-build", "retainer"],
				portfolio: ["solidarity-fund"],
			},
		],
	},
	{
		slug: "advisory-education-support",
		name: "Advisory, Education & Support",
		kicker: "Facilitation",
		summary: "Advice, learning and support that leave your team and community able to run what's built.",
		category: "Facilitation",
		services: [
			{
				slug: "web3-technical-consulting",
				name: "Web3 & Technical Consulting",
				kicker: "Advisory",
				summary: "Independent advice on architecture, technology choices and existing code.",
				intro: "We help you make technical decisions before and during a build, and review what you already have.",
				sections: [
					{
						items: [
							{
								name: "Architecture and technology choices",
								description: "Which chains, tools and designs fit your goals.",
							},
							{
								name: "Code and contract review",
								description: "A review of existing code for correctness, safety and maintainability.",
							},
							{
								name: "Integration support",
								description: "Helping your team adopt and integrate tools.",
							},
						],
					},
				],
				delivery: ["discovery", "retainer"],
				portfolio: ["shared-visions-our-coop"],
			},
			{
				slug: "workshops-learning-sessions",
				name: "Workshops & Learning Sessions",
				kicker: "Workshops · Pay what feels right",
				headline: "Money, coordination and the cryptoleft: learn with us",
				summary: "Crypto, money design and facilitation workshops for co-ops, DAOs and community groups, run 1:1 or in small groups.",
				intro: "We build tools for money and collective organising, and we teach how they work. Sessions are practical and conversational, 1:1 or in small groups, for people who are curious, getting organised with others, or ready to contribute.",
				sections: [
					{
						heading: "New to crypto and money design",
						audience: "People who want to understand crypto and rethink what money is for.",
						items: [
							{
								name: "Intro to crypto",
								description: "What crypto is and isn't, and how to get started safely, without the hype.",
							},
							{
								name: "Intro to money design",
								description: "How money systems are made, why the design choices matter, and how communities can shape their own.",
							},
						],
					},
					{
						heading: "Organising with others",
						audience: "Collectives, co-ops, DAOs and teams who want to work together with less friction and more voice.",
						items: [
							{
								name: "Intro to Liberating Structures",
								description: "A hands-on taste of simple facilitation methods that include everyone.",
							},
							{
								name: "Workshop design and support",
								description: "Help designing and running your own gatherings.",
							},
							{
								name: "Liberating Structures learning journey",
								description: "A guided path to learn, practise and share the methods over time, in the spirit of the Wise Crowds Learning Journey.",
							},
							{
								name: "Self-management tools",
								description: "An introduction to tools that help groups coordinate without a boss, and support putting them into practice.",
							},
						],
					},
					{
						heading: "Contributing to the cryptoleft",
						audience: "People who want to build, fund or organise where crypto meets solidarity.",
						items: [
							{
								name: "Ecosystem overview and guidance",
								description: "A map of the projects, people and ideas in the cryptoleft, and help finding where your skills and energy fit.",
							},
						],
					},
				],
				format: "1:1 or small group",
				delivery: {
					pricing: "Pay what feels right",
				},
				portfolio: ["events-workshops", "shared-visions-our-coop"],
				cta: "Let's talk",
			},
			{
				slug: "event-programming-talks",
				name: "Event Programming & Talks",
				kicker: "Events",
				summary: "Curated programmes, panels and talks on cooperative finance and post-capitalist tools.",
				intro: "We curate and host event programmes, and speak on cooperative finance, solidarity economics and the tools we build.",
				sections: [
					{
						items: [
							{
								name: "Event programmes",
								description: "Curated tracks and side events, from planning to running on the day.",
							},
							{
								name: "Talks and panels",
								description: "Speakers and moderators for your event.",
							},
						],
					},
				],
				delivery: ["project-build"],
				portfolio: ["events-workshops"],
			},
			{
				slug: "maintenance-support",
				name: "Maintenance & Support",
				kicker: "Support",
				summary: "Keeping live contracts, apps and bots running, updated and monitored.",
				intro: "Once something is live, we keep it working: monitoring, updates, fixes, and the scheduled contract calls that keep protocols moving.",
				sections: [
					{
						items: [
							{
								name: "Monitoring and alerts",
								description: "Watching contracts and apps, with alerts when something needs attention.",
							},
							{
								name: "Updates and fixes",
								description: "Dependency updates, bug fixes and small improvements.",
							},
							{
								name: "Contract upkeep",
								description: "Running scheduled contract functions so nothing stalls.",
							},
						],
					},
				],
				delivery: ["retainer"],
				portfolio: ["keepers"],
			},
		],
	},
];

export const ENGAGEMENTS: Engagement[] = [
	{
		slug: "discovery",
		name: "Discovery",
		kind: "Discovery",
		bestFor: "An idea that needs shaping before anyone commits to a build.",
		price: {
			from: 500,
			currency: "USD",
		},
		duration: "About 2 weeks",
		payment: "Upfront",
		includes: [
			"Requirements and user research",
			"Technical architecture",
			"A clickable prototype",
			"A quote for the build",
		],
		outcome: "A scoped plan, a prototype and a quote. The fee is credited toward a Project Build.",
		leadsTo: "project-build",
	},
	{
		slug: "project-build",
		name: "Project Build",
		kind: "Project-based",
		bestFor: "A defined product, protocol or app that's ready to build.",
		price: {
			from: 1000,
			currency: "USD",
		},
		duration: "Set by scope",
		payment: "By milestone",
		includes: [
			"Design and development",
			"Testing and deployment",
			"Handover docs",
			"A support window after launch",
		],
		outcome: "A shipped product, open source and owned by you.",
		leadsTo: "retainer",
	},
	{
		slug: "retainer",
		name: "Retainer",
		kind: "Ongoing / retained",
		bestFor: "A live product or programme that needs continuous development and support.",
		price: {
			from: 5000,
			currency: "USD",
			per: "month",
			minimumMonths: 3,
		},
		duration: "Ongoing, 3-month minimum",
		payment: "Monthly",
		includes: [
			"Reserved monthly capacity",
			"A regular delivery rhythm",
			"Roadmap planning",
			"Maintenance and monitoring",
		],
		outcome: "Continuous improvement and support, without re-scoping each piece of work.",
	},
];

export const getCategory = (slug: string) =>
	SERVICE_CATEGORIES.find((category) => category.slug === slug);

export const getEngagement = (slug: EngagementSlug) =>
	ENGAGEMENTS.find((engagement) => engagement.slug === slug)!;

export const categoryPath = (slug: CategorySlug) => `/services/${slug}`;
export const categoryId = (slug: CategorySlug) =>
	`${SITE_URL}${categoryPath(slug)}#service`;
export const serviceUrl = (category: CategorySlug, service: string) =>
	`${SITE_URL}${categoryPath(category)}#${service}`;
export const engagementId = (slug: EngagementSlug) =>
	`${SITE_URL}/services#${slug}`;

/** Engagement slugs a service is delivered through; empty for own pricing */
export const engagementsFor = (service: Service) =>
	Array.isArray(service.delivery) ? service.delivery : [];

/** Short delivery labels for a service card */
const DELIVERY_TAGS: Record<EngagementSlug, string> = {
	discovery: "Discovery",
	"project-build": "Project-based",
	retainer: "Retainer",
};

export const deliveryTags = (service: Service) =>
	Array.isArray(service.delivery)
		? service.delivery.map((slug) => DELIVERY_TAGS[slug])
		: [service.delivery.pricing];

export const formatPrice = (price: Engagement["price"]) =>
	`From ${new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: price.currency,
		maximumFractionDigits: 0,
	}).format(price.from)}${price.per === "month" ? "/month" : ""}`;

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
			"It depends on scope. Every build starts with a quote, usually after Discovery. Our prices are starting points, not fixed rates.",
	},
	{
		question: "Who owns the code?",
		answer:
			"You do. We publish under an open-source licence unless we agree otherwise.",
	},
	{
		question: "How long does a build take?",
		answer:
			"Weeks to months, depending on scope. A focused integration can ship in weeks; protocol and product builds usually run a season or more. Every engagement gets a quote after Discovery.",
	},
	{
		question: "Do you work with organisations outside crypto?",
		answer:
			"Yes. We build for cooperatives, NGOs and cultural organisations, such as a euro-backed community currency for an artists' cooperative funded by Creative Europe. Blockchain is a tool, not a requirement.",
	},
];

// schema.org JSON-LD -------------------------------------------------------
//
// /services declares the Organization's OfferCatalog: one Offer per
// engagement, each listing the services delivered through it. Each category
// page declares the category Service and its services, which point back at
// those Offers by @id. Every name and description is text on the page.

const provider = { "@id": ORGANIZATION_ID };

function engagementLd(engagement: Engagement) {
	const { price } = engagement;
	const priceSpecification = price.per
		? {
				"@type": "UnitPriceSpecification",
				minPrice: price.from,
				priceCurrency: price.currency,
				unitCode: "MON",
				referenceQuantity: {
					"@type": "QuantitativeValue",
					value: 1,
					unitCode: "MON",
				},
				...(price.minimumMonths
					? {
							billingDuration: {
								"@type": "QuantitativeValue",
								minValue: price.minimumMonths,
								unitCode: "MON",
							},
						}
					: {}),
			}
		: {
				"@type": "PriceSpecification",
				minPrice: price.from,
				priceCurrency: price.currency,
			};

	return {
		"@type": "Offer",
		"@id": engagementId(engagement.slug),
		name: engagement.name,
		description: engagement.bestFor,
		url: engagementId(engagement.slug),
		seller: provider,
		businessFunction: "http://purl.org/goodrelations/v1#ProvideService",
		areaServed: "Worldwide",
		priceSpecification,
		itemOffered: SERVICE_CATEGORIES.flatMap((category) =>
			category.services
				.filter((service) =>
					engagementsFor(service).includes(engagement.slug),
				)
				.map((service) => ({
					"@id": serviceUrl(category.slug, service.slug),
				})),
		),
	};
}

/** JSON-LD for /services: the engagement OfferCatalog and the FAQ */
export function servicesJsonLd() {
	const catalog = {
		"@context": "https://schema.org",
		"@type": "OfferCatalog",
		"@id": CATALOG_ID,
		name: "Bread Cooperative services",
		// Linked to the Organization by its hasOfferCatalog (src/app/layout.tsx);
		// OfferCatalog has no provider property.
		itemListElement: ENGAGEMENTS.map(engagementLd),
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

const outputLd = (types?: OutputType[]) =>
	types?.length ? { serviceOutput: types.map((type) => ({ "@type": type })) } : {};

function serviceLd(category: ServiceCategory, service: Service) {
	const audiences = service.sections.flatMap((section) =>
		section.audience ? [section.audience] : [],
	);
	const titled = service.sections.filter((section) => section.heading);

	return {
		"@type": "Service",
		"@id": serviceUrl(category.slug, service.slug),
		name: service.name,
		description: service.intro,
		category: category.name,
		provider,
		areaServed: "Worldwide",
		url: serviceUrl(category.slug, service.slug),
		...outputLd(category.serviceOutput),
		...(audiences.length
			? {
					audience: audiences.map((audienceType) => ({
						"@type": "Audience",
						audienceType,
					})),
				}
			: {}),
		offers: Array.isArray(service.delivery)
			? service.delivery.map((slug) => ({ "@id": engagementId(slug) }))
			: {
					"@type": "Offer",
					name: service.delivery.pricing,
					description: [service.delivery.pricing, service.format]
						.filter(Boolean)
						.join(", "),
					seller: provider,
				},
		...(titled.length
			? {
					hasOfferCatalog: {
						"@type": "OfferCatalog",
						name: service.name,
						itemListElement: titled.map((section) => ({
							"@type": "OfferCatalog",
							name: section.heading,
							itemListElement: section.items.map((item) => ({
								"@type": "Offer",
								itemOffered: {
									"@type": "Service",
									name: item.name,
									description: item.description,
								},
							})),
						})),
					},
				}
			: {}),
		subjectOf: service.portfolio.map((slug) => ({
			"@type": "CreativeWork",
			name: PORTFOLIO[slug],
			url: portfolioUrl(slug),
		})),
	};
}

/** JSON-LD for /services/<category>: the category, its services, breadcrumbs */
export function categoryJsonLd(category: ServiceCategory) {
	const categoryLd = {
		"@type": "Service",
		"@id": categoryId(category.slug),
		name: category.name,
		description: category.summary,
		category: category.category,
		provider,
		areaServed: "Worldwide",
		url: `${SITE_URL}${categoryPath(category.slug)}`,
		...outputLd(category.serviceOutput),
		...(category.relatedTo?.length
			? {
					isRelatedTo: category.relatedTo.map((slug) => ({
						"@id": categoryId(slug),
					})),
				}
			: {}),
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: category.name,
			itemListElement: category.services.map((service) => ({
				"@type": "Offer",
				itemOffered: { "@id": serviceUrl(category.slug, service.slug) },
			})),
		},
	};

	const breadcrumbs = {
		"@type": "BreadcrumbList",
		itemListElement: [
			{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
			{
				"@type": "ListItem",
				position: 2,
				name: "Services",
				item: `${SITE_URL}/services`,
			},
			{
				"@type": "ListItem",
				position: 3,
				name: category.name,
				item: `${SITE_URL}${categoryPath(category.slug)}`,
			},
		],
	};

	return {
		"@context": "https://schema.org",
		"@graph": [
			categoryLd,
			...category.services.map((service) => serviceLd(category, service)),
			breadcrumbs,
		],
	};
}

/** Markdown summary of the services for /llms.txt */
export function servicesMarkdown() {
	const categories = SERVICE_CATEGORIES.flatMap((category) => [
		`### [${category.name}](${SITE_URL}${categoryPath(category.slug)})`,
		"",
		category.summary,
		"",
		...category.services.map(
			(service) =>
				`- **${service.name}**: ${service.summary} ${
					Array.isArray(service.delivery)
						? `Delivered as ${service.delivery
								.map((slug) => getEngagement(slug).name)
								.join(", ")}.`
						: `${service.delivery.pricing}.`
				} Related work: ${service.portfolio
					.map((slug) => `[${PORTFOLIO[slug]}](${portfolioUrl(slug)})`)
					.join(", ")}.`,
		),
		"",
	]);
	const engagements = ENGAGEMENTS.map(
		(engagement) =>
			`- **${engagement.name}** (${engagement.kind}; ${engagement.duration}; ${formatPrice(engagement.price).toLowerCase()}): ${engagement.bestFor} ${engagement.outcome}`,
	);
	return [
		"## Services",
		"",
		...categories,
		"## How we work",
		"",
		"All prices are starting prices.",
		"",
		...engagements,
	].join("\n");
}
