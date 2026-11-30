/**
 * Single source of truth for bread.coop/services: the category cards, the
 * category and service modals, the engagement offers, the FAQ, their
 * schema.org JSON-LD and /llms.txt are all built from this file. Edit copy
 * and prices here.
 *
 * Model: four service categories, each holding the services we provide. Each
 * service is delivered through one or more engagements (Discovery, Custom
 * Build, Retainer), or has its own pricing. Engagements describe how we work
 * together; services describe what we deliver.
 *
 * Category slugs are shared with the docs Portfolio (`services` frontmatter in
 * bread-docs src/content/docs/portfolio/), which links to /services#<category>.
 */

export const SITE_URL = "https://bread.coop";
export const SERVICES_URL = `${SITE_URL}/services`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const CATALOG_ID = `${SERVICES_URL}#catalog`;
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

export type EngagementSlug = "discovery" | "custom-build" | "retainer";

/** schema.org types a category's services produce (`serviceOutput`). */
export type OutputType =
	| "SoftwareSourceCode"
	| "SoftwareApplication"
	| "WebSite"
	| "WebApplication"
	| "MobileApplication"
	| "CreativeWork";

export type ServiceSection = {
	/** Sub-heading, for services with more than one group of items */
	heading?: string;
	/** Who this group is for (schema.org `audience`) */
	audience?: string;
	items: { name: string; description: string }[];
};

export type Service = {
	/** Stable id: the modal's #hash and the schema.org @id fragment */
	slug: string;
	/** Search-friendly name: list item, modal title and schema.org name */
	name: string;
	/** One sentence, shown in the category modal */
	summary: string;
	/** Opening paragraph of the modal, and the schema.org description */
	intro: string;
	/** Modal heading, when it should differ from the name */
	headline?: string;
	sections: ServiceSection[];
	/** How sessions run, when that matters */
	format?: string;
	/** Engagements this service is delivered through, or its own pricing */
	delivery: EngagementSlug[] | { pricing: string };
	/** Extra line under own pricing */
	pricingNote?: string;
	/** Related docs.bread.coop/portfolio entries */
	portfolio: PortfolioSlug[];
	/** Call-to-action label; defaults to "Start a project" */
	cta?: string;
};

export type ServiceCategory = {
	/** Stable id: the overview modal's #hash, shared with the docs portfolio */
	slug: CategorySlug;
	name: string;
	/** One or two sentences for the card */
	summary: string;
	/** Opening paragraph of the overview modal, and the schema.org description */
	intro: string;
	goodFor: string;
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
	/** Engagement type, shown above the name */
	kind: string;
	/** Starting price */
	price: {
		from: number;
		currency: "USD";
		per?: "month";
		minimumMonths?: number;
	};
	/** Timing, shown as a small line under the price */
	duration: string;
	/** How the engagement runs: modality, cost and timeline */
	description: string;
	/** What the client can expect from the engagement */
	expect: string[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
	{
		slug: "software-smart-contracts",
		name: "Software & Smart Contract Development",
		summary: "Smart contracts, token economics and AI agents, delivered as tested, open-source code you own.",
		intro: "We write the code that runs your project: smart contracts on Ethereum, other EVM chains and Stellar, the economics those contracts encode, and AI agents that work in your community's chats. Everything is tested, open source by default and handed over to you.",
		goodFor: "Teams launching a token, protocol or onchain product, and organisations that want an AI assistant they control.",
		category: "Software development",
		serviceOutput: ["SoftwareSourceCode", "SoftwareApplication"],
		services: [
			{
				slug: "smart-contract-development",
				name: "Smart Contract Development",
				summary: "Secure, tested contracts for Ethereum, EVM chains and Stellar, deployed and kept running.",
				intro: "We write, test and deploy smart contracts for Ethereum and other EVM chains, and Soroban contracts on Stellar. Every repo ships with automated tests and a deployment pipeline, and is open source by default.",
				sections: [{ items: [
					{
						name: "Contract development",
						description: "Solidity for Ethereum, Gnosis, Celo and Polygon; Soroban for Stellar.",
					},
					{
						name: "Testing and CI",
						description: "Tests, coverage, static analysis and upgrade-safety checks on every change.",
					},
					{
						name: "Restaking and offchain compute",
						description: "EigenLayer AVSs with Rust operator nodes, and heavy computation settled onchain, as in Gas Killer.",
					},
					{
						name: "Deployment and automation",
						description: "Verified deployments, and keepers that run scheduled contract calls.",
					},
				] }],
				delivery: ["custom-build", "retainer"],
				portfolio: [
					"coopstable",
					"gas-killer",
					"eigenlayer-avs",
					"etherform",
					"keepers",
				],
			},
			{
				slug: "protocol-token-economics",
				name: "Protocol & Token Economics",
				summary: "How your protocol or token works economically, designed and modelled before it's built.",
				intro: "We design how a protocol or token works economically: supply and issuance, incentives, fees and where the yield goes. Then we model it, so the numbers hold before anything is deployed.",
				sections: [{ items: [
					{
						name: "Token design",
						description: "Supply, issuance and distribution.",
					},
					{
						name: "Incentives, fees and yield",
						description: "Staking, yield routing and fee flows that reward the behaviour you want.",
					},
					{
						name: "Modelling and build plan",
						description: "Scenarios that test the design, and a plan for building it.",
					},
				] }],
				delivery: ["discovery", "custom-build"],
				portfolio: ["solidarity-fund", "crowdstake-fun", "coopstable"],
			},
			{
				slug: "ai-agent-chatbot-development",
				name: "AI Agent & Chatbot Development",
				summary: "AI agents and bots that work inside the chat apps your community already uses.",
				intro: "We build AI agents and bots for Signal, Telegram, Slack and Discord, so your community gets help where it already talks.",
				sections: [{ items: [
					{
						name: "AI agents and assistants",
						description: "Agents with shared memory and a knowledge base for your organisation.",
					},
					{
						name: "Messaging bots",
						description: "Transcription, translation, payments and fiat on-ramps inside a chat.",
					},
					{
						name: "Private hosting",
						description: "Trusted execution environments that even their operators can't read.",
					},
				] }],
				delivery: ["custom-build", "retainer"],
				portfolio: ["sigstack", "labor-fun", "telegram-onramp-bots"],
			},
		],
	},
	{
		slug: "community-finance",
		name: "Community Finance Infrastructure",
		summary: "We coordinate the design and build of solidarity finance tools: the economics, and the software and apps that run them.",
		intro: "We help communities create their own money and shared funds. Most projects need a currency or funding model, contracts and an app, so we coordinate the design and bring in our software and web teams to build it.",
		goodFor: "Cooperatives, community groups, NGOs and local currency initiatives.",
		category: "Development service",
		relatedTo: ["software-smart-contracts", "websites-apps-content"],
		services: [
			{
				slug: "stablecoin-community-currency-development",
				name: "Stablecoin & Community Currency Development",
				summary: "Yield-backed stablecoins and community currencies, from the design to the app people use.",
				intro: "We design and build stablecoins and community currencies whose collateral earns yield for the community, while holders keep their principal.",
				sections: [{ items: [
					{
						name: "Currency design",
						description: "Backing, issuance and redemption, worked out with you.",
					},
					{
						name: "Currency contracts",
						description: "Minting, redemption, peg and collateral management.",
					},
					{
						name: "Yield distribution",
						description: "Collateral yield sent to members, projects or a treasury.",
					},
					{
						name: "Fiat on-ramps",
						description: "Ways to move between local money and the currency.",
					},
				] }],
				delivery: ["discovery", "custom-build"],
				portfolio: [
					"solidarity-fund",
					"coopstable",
					"shared-visions-our-coop",
					"telegram-onramp-bots",
				],
			},
			{
				slug: "crowdfunding-mutual-aid-platforms",
				name: "Crowdfunding & Mutual Aid Platforms",
				summary: "Crowdfunding, savings circles and mutual aid funds, with the group's rules written into code.",
				intro: "Groups that pool money run on trust. We write the group's rules into contracts and apps, so no single person holds the pot and members anywhere can take part.",
				sections: [{ items: [
					{
						name: "Crowdfunding from interest",
						description: "Backers keep their deposit, and the yield funds the goal.",
					},
					{
						name: "Savings circles",
						description: "Members pay in on a schedule and take turns receiving the pot.",
					},
					{
						name: "Safety nets and mutual aid",
						description: "Shared funds for sickness or loss of work, and local-first tools for mutual aid.",
					},
				] }],
				delivery: ["custom-build"],
				portfolio: ["crowdstake-fun", "stacks", "safety-net", "mutualaid-fun"],
			},
		],
	},
	{
		slug: "websites-apps-content",
		name: "Websites, Apps & Content",
		summary: "The parts people see and use: design, websites, web and mobile apps, and the content that explains them.",
		intro: "We design and build what people see and use, and write the words that explain it. Where it helps, what we build connects to blockchains and wallets, explained in plain language for the people using it.",
		goodFor: "Projects that need a site, an app or content, and teams whose product needs to be easier to use.",
		category: "Web and content production",
		serviceOutput: ["WebSite", "WebApplication", "MobileApplication", "CreativeWork"],
		services: [
			{
				slug: "website-app-development",
				name: "Website & App Development",
				summary: "Fast, accessible websites and web and mobile apps, connected to blockchains where it helps.",
				intro: "We build websites and web and mobile apps that load fast and work for everyone. Where it helps, they connect to blockchains and crypto wallets, so people keep control of their own money and data.",
				sections: [{ items: [
					{
						name: "Websites",
						description: "Organisation and project sites.",
					},
					{
						name: "Web and mobile apps",
						description: "Apps for browsers and phones, including mini apps inside Telegram and MiniPay.",
					},
					{
						name: "Wallet and blockchain connections",
						description: "Sign-in with a wallet, payments and onchain data, in plain language for users.",
					},
				] }],
				delivery: ["custom-build", "retainer"],
				portfolio: ["crowdstake-fun", "safety-net", "stacks", "kohaku-extension"],
			},
			{
				slug: "ux-ui-design",
				name: "UX & UI Design",
				summary: "User research and interface design for products people can actually use, including crypto products.",
				intro: "We research how people will use your product, then design the flows and interfaces and test them with prototypes. We're used to crypto products, where clear design matters most.",
				sections: [{ items: [
					{
						name: "User research",
						description: "Interviews and testing with the people who'll use it.",
					},
					{
						name: "Interaction and visual design",
						description: "Flows, prototypes, interfaces and design systems.",
					},
				] }],
				delivery: ["discovery", "custom-build", "retainer"],
				portfolio: ["kohaku-extension", "stacks"],
			},
			{
				slug: "web-content-knowledge-management",
				name: "Web Content & Knowledge Management",
				summary: "Website and marketing content, and knowledge bases your team can keep up to date.",
				intro: "We write the content that explains your work, and set up the places it lives, so your team and community can find and update what they know.",
				sections: [{ items: [
					{
						name: "Website and marketing content",
						description: "Site copy, articles and explainers.",
					},
					{
						name: "Knowledge bases and docs",
						description: "Docs sites and knowledge bases with a CMS your team can edit.",
					},
					{
						name: "Content strategy",
						description: "What to say, to whom, and where.",
					},
				] }],
				delivery: ["custom-build", "retainer"],
				portfolio: ["solidarity-fund"],
			},
		],
	},
	{
		slug: "advisory-education-support",
		name: "Advisory, Education & Support",
		summary: "Advice, learning and support that leave your team and community able to run what's built.",
		intro: "We help teams decide what to build, teach communities how these tools work, and keep live products running.",
		goodFor: "Teams making technical decisions, communities learning together, and live products that need care.",
		category: "Facilitation",
		services: [
			{
				slug: "web3-blockchain-consulting",
				name: "Web3 & Blockchain Consulting",
				summary: "Independent advice on architecture, technology choices and existing code.",
				intro: "We help you make technical decisions before and during a build, and review what you already have.",
				sections: [{ items: [
					{
						name: "Architecture and technology choices",
						description: "Which chains, tools and designs fit your goals.",
					},
					{
						name: "Code and contract review",
						description: "Existing code reviewed for correctness, safety and maintainability.",
					},
					{
						name: "Integration support",
						description: "Helping your team adopt and integrate tools.",
					},
				] }],
				delivery: ["discovery", "retainer"],
				portfolio: ["shared-visions-our-coop"],
			},
			{
				slug: "workshops-training-talks",
				name: "Workshops, Training & Talks",
				summary: "Crypto, money design and facilitation workshops for co-ops, DAOs and community groups, 1:1 or in small groups, plus talks for your event.",
				intro: "We build tools for money and collective organising, and we teach how they work. Sessions are practical and conversational, 1:1 or in small groups, for people who are curious, getting organised with others, or ready to contribute. We also speak at and programme events.",
				headline: "Money, coordination and the cryptoleft: learn with us",
				sections: [
					{
						heading: "New to crypto and money design",
						audience: "People who want to understand crypto and rethink what money is for.",
						items: [
							{ name: "Intro to crypto", description: "What crypto is and isn't, and how to get started safely, without the hype." },
							{ name: "Intro to money design", description: "How money systems are made, why the design choices matter, and how communities can shape their own." },
						],
					},
					{
						heading: "Organising with others",
						audience: "Collectives, co-ops, DAOs and teams who want to work together with less friction and more voice.",
						items: [
							{ name: "Intro to Liberating Structures", description: "A hands-on taste of simple facilitation methods that include everyone." },
							{ name: "Workshop design and support", description: "Help designing and running your own gatherings." },
							{ name: "Liberating Structures learning journey", description: "A guided path to learn, practise and share the methods over time, in the spirit of the Wise Crowds Learning Journey." },
							{ name: "Self-management tools", description: "An introduction to tools that help groups coordinate without a boss, and support putting them into practice." },
						],
					},
					{
						heading: "Contributing to the cryptoleft",
						audience: "People who want to build, fund or organise where crypto meets solidarity.",
						items: [
							{ name: "Ecosystem overview and guidance", description: "A map of the projects, people and ideas in the cryptoleft, and help finding where your skills and energy fit." },
						],
					},
					{
						heading: "Talks and events",
						audience: "Conferences, festivals and gatherings on cooperative finance and post-capitalist tools.",
						items: [
							{ name: "Talks and panels", description: "Speakers and moderators for your event." },
							{ name: "Event programmes", description: "Curated tracks and side events, from planning to running on the day." },
						],
					},
				],
				format: "1:1, small group or event",
				delivery: {
					pricing: "Pay what feels right",
				},
				pricingNote: "Event programmes are quoted per event.",
				cta: "Let's talk",
				portfolio: ["events-workshops", "shared-visions-our-coop"],
			},
			{
				slug: "maintenance-support",
				name: "Maintenance & Support",
				summary: "Keeping live contracts, apps and bots running, updated and monitored.",
				intro: "Once something is live, we keep it working: monitoring, updates, fixes and the scheduled contract calls that keep protocols moving.",
				sections: [{ items: [
					{
						name: "Monitoring and alerts",
						description: "Alerts when a contract or app needs attention.",
					},
					{
						name: "Updates and fixes",
						description: "Dependency updates, bug fixes and small improvements.",
					},
				] }],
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
		kind: "One-time",
		price: {
			from: 500,
			currency: "USD",
		},
		duration: "About 2 weeks",
		description: "A short, paid engagement to agree on what to build before anyone commits to it. We work through your goals with you over a few sessions. If you go ahead, the fee is credited toward the build.",
		expect: [
			"A written scope and technical plan",
			"A clickable prototype",
			"A fixed quote for the build",
		],
	},
	{
		slug: "custom-build",
		name: "Custom Build",
		kind: "Project-based",
		price: {
			from: 1500,
			currency: "USD",
		},
		duration: "Timeline set by scope",
		description: "We build an agreed scope for a fixed price, paid in milestones. You see working software at every milestone, and the code is yours, open source by default.",
		expect: [
			"A fixed price and milestone plan before work starts",
			"A demo and review at each milestone",
			"Launch, handover docs and a support window after launch",
		],
	},
	{
		slug: "retainer",
		name: "Retainer",
		kind: "Ongoing support",
		price: {
			from: 450,
			currency: "USD",
			per: "month",
			minimumMonths: 3,
		},
		duration: "Monthly, 3-month minimum",
		description: "For live products and programmes. You reserve our time each month for development, fixes and support, and we plan the work with you every month.",
		expect: [
			"A monthly plan and progress report",
			"Fixes, updates and monitoring",
			"Small features without re-scoping",
		],
	},
];

export const getEngagement = (slug: EngagementSlug) =>
	ENGAGEMENTS.find((engagement) => engagement.slug === slug)!;

export const categoryUrl = (slug: CategorySlug) => `${SERVICES_URL}#${slug}`;
export const serviceUrl = (slug: string) => `${SERVICES_URL}#${slug}`;
export const engagementUrl = (slug: EngagementSlug) => `${SERVICES_URL}#${slug}`;

/** Engagement slugs a service is delivered through; empty for own pricing */
export const engagementsFor = (service: Service) =>
	Array.isArray(service.delivery) ? service.delivery : [];

export const formatPrice = (price: Engagement["price"]) =>
	`From ${new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: price.currency,
		maximumFractionDigits: 0,
	}).format(price.from)}${price.per === "month" ? "/month" : ""}`;

/** Portfolio entries across a category's services, in order, without repeats */
export const categoryPortfolio = (category: ServiceCategory) => [
	...new Set(category.services.flatMap((service) => service.portfolio)),
];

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
// Everything is declared on /services, where every name and description is
// text on the page (cards, modals and offer cards):
// - each category is a Service at #<category>, listing its services;
// - each service is a Service at #<service>, pointing at the engagements it
//   is delivered through;
// - the OfferCatalog holds one Offer per engagement, listing its services.
// The Organization links the catalog with hasOfferCatalog (layout.tsx).

const provider = { "@id": ORGANIZATION_ID };

const outputLd = (types?: OutputType[]) =>
	types?.length
		? { serviceOutput: types.map((type) => ({ "@type": type })) }
		: {};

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
		"@id": engagementUrl(engagement.slug),
		name: engagement.name,
		description: engagement.description,
		url: engagementUrl(engagement.slug),
		seller: provider,
		businessFunction: "http://purl.org/goodrelations/v1#ProvideService",
		areaServed: "Worldwide",
		priceSpecification,
		itemOffered: SERVICE_CATEGORIES.flatMap((category) =>
			category.services
				.filter((service) =>
					engagementsFor(service).includes(engagement.slug),
				)
				.map((service) => ({ "@id": serviceUrl(service.slug) })),
		),
	};
}

function serviceLd(category: ServiceCategory, service: Service) {
	const audiences = service.sections.flatMap((section) =>
		section.audience ? [section.audience] : [],
	);
	const titled = service.sections.filter((section) => section.heading);

	return {
		"@type": "Service",
		"@id": serviceUrl(service.slug),
		name: service.name,
		description: service.intro,
		category: category.name,
		provider,
		areaServed: "Worldwide",
		url: serviceUrl(service.slug),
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
			? service.delivery.map((slug) => ({ "@id": engagementUrl(slug) }))
			: {
					"@type": "Offer",
					name: service.delivery.pricing,
					description: [service.delivery.pricing, service.pricingNote]
						.filter(Boolean)
						.join(". "),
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

function categoryLd(category: ServiceCategory) {
	return {
		"@type": "Service",
		"@id": categoryUrl(category.slug),
		name: category.name,
		description: category.intro,
		category: category.category,
		provider,
		areaServed: "Worldwide",
		url: categoryUrl(category.slug),
		...outputLd(category.serviceOutput),
		...(category.relatedTo?.length
			? {
					isRelatedTo: category.relatedTo.map((slug) => ({
						"@id": categoryUrl(slug),
					})),
				}
			: {}),
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: category.name,
			itemListElement: category.services.map((service) => ({
				"@type": "Offer",
				itemOffered: { "@id": serviceUrl(service.slug) },
			})),
		},
	};
}

/** JSON-LD for /services: categories, services, engagements and the FAQ */
export function servicesJsonLd() {
	const graph = {
		"@context": "https://schema.org",
		"@graph": [
			...SERVICE_CATEGORIES.flatMap((category) => [
				categoryLd(category),
				...category.services.map((service) => serviceLd(category, service)),
			]),
			{
				"@type": "OfferCatalog",
				"@id": CATALOG_ID,
				name: "Bread Cooperative services",
				// Linked to the Organization by its hasOfferCatalog (layout.tsx);
				// OfferCatalog has no provider property.
				itemListElement: ENGAGEMENTS.map(engagementLd),
			},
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

	return [graph, faq];
}

/** Markdown summary of the services for /llms.txt */
export function servicesMarkdown() {
	const categories = SERVICE_CATEGORIES.flatMap((category) => [
		`### [${category.name}](${categoryUrl(category.slug)})`,
		"",
		`${category.intro} Good for: ${category.goodFor}`,
		"",
		...category.services.map(
			(service) =>
				`- **[${service.name}](${serviceUrl(service.slug)})**: ${service.summary} ${
					Array.isArray(service.delivery)
						? `Available as ${service.delivery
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
			`- **${engagement.name}** (${engagement.kind}; ${formatPrice(engagement.price).toLowerCase()}; ${engagement.duration.toLowerCase()}): ${engagement.description}`,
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
