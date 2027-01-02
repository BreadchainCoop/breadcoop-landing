/**
 * Single source of truth for bread.coop/services: the service list, the
 * engagement offers, their schema.org JSON-LD and /llms.txt are all built from
 * this file. Edit copy and prices here.
 */

export const SITE_URL = "https://bread.coop";
export const SERVICES_URL = `${SITE_URL}/services`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const CATALOG_ID = `${SERVICES_URL}#catalog`;

export type CategorySlug =
	| "software-smart-contracts"
	| "community-finance"
	| "websites-apps-content"
	| "advisory-education-support";

export type Service = {
	/** Stable id: the #anchor on the page and the schema.org @id fragment */
	slug: string;
	name: string;
	/** The sentence shown on the page, and the schema.org description */
	description: string;
};

export type ServiceCategory = {
	/** Stable id: the #anchor on the page and the schema.org @id fragment */
	slug: CategorySlug;
	name: string;
	services: Service[];
};

export type Engagement = {
	slug: string;
	name: string;
	/** Starting price */
	price: { from: number; currency: "USD"; per?: "month" };
	description: string;
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
	{
		slug: "software-smart-contracts",
		name: "Software & Smart Contract Development",
		services: [
			{
				slug: "smart-contract-development",
				name: "Smart Contract Development",
				description:
					"We write, test and deploy smart contracts on Ethereum, other EVM chains and Stellar.",
			},
			{
				slug: "protocol-token-economics",
				name: "Protocol & Token Economics",
				description:
					"We design how a token is issued, what backs it and where the yield goes.",
			},
			{
				slug: "ai-agent-chatbot-development",
				name: "AI Agent & Chatbot Development",
				description:
					"We build AI assistants and bots for Signal, Telegram, Slack and Discord.",
			},
		],
	},
	{
		slug: "community-finance",
		name: "Community Finance Infrastructure",
		services: [
			{
				slug: "stablecoin-community-currency-development",
				name: "Stablecoin & Community Currency Development",
				description:
					"We build stablecoins and community currencies that earn yield for your community.",
			},
			{
				slug: "crowdfunding-mutual-aid-platforms",
				name: "Crowdfunding & Mutual Aid Platforms",
				description:
					"We build apps for crowdfunding, savings circles and mutual aid funds.",
			},
		],
	},
	{
		slug: "websites-apps-content",
		name: "Websites, Apps & Content",
		services: [
			{
				slug: "website-app-development",
				name: "Website & App Development",
				description: "We build websites, web apps and mobile apps.",
			},
			{
				slug: "ux-ui-design",
				name: "UX & UI Design",
				description:
					"We design the screens and flows for your website or app.",
			},
			{
				slug: "web-content-knowledge-management",
				name: "Web Content & Knowledge Management",
				description:
					"We write website copy, documentation and user guides.",
			},
		],
	},
	{
		slug: "advisory-education-support",
		name: "Advisory, Education & Support",
		services: [
			{
				slug: "web3-blockchain-consulting",
				name: "Web3 & Blockchain Consulting",
				description:
					"We advise on technical choices, review smart contracts and help with integrations.",
			},
			{
				slug: "workshops-training-talks",
				name: "Workshops, Training & Talks",
				description:
					"We run workshops and webinars, and speak at events. Pay what feels right.",
			},
			{
				slug: "maintenance-support",
				name: "Maintenance & Support",
				description:
					"We keep your contracts, apps and bots running after launch.",
			},
		],
	},
];

export const ENGAGEMENTS: Engagement[] = [
	{
		slug: "discovery",
		name: "Discovery",
		price: { from: 750, currency: "USD" },
		description:
			"Start here if you're still working out what to build. You'll get a plan and a quote.",
	},
	{
		slug: "custom-build",
		name: "Custom Build",
		price: { from: 3000, currency: "USD" },
		description:
			"You know what you need, and we build it. We agree on the scope and price before work starts.",
	},
	{
		slug: "monthly-services",
		name: "Monthly Services",
		price: { from: 50, currency: "USD", per: "month" },
		description:
			"We look after ongoing work once something's live, and the price depends on what you need each month.",
	},
];

export const PRINCIPLES = [
	{
		title: "You own the code.",
		description: "It's open source by default.",
	},
	{
		title: "No hourly billing.",
		description: "Work is priced up front.",
	},
];

/** Link to a category, service or engagement on the page */
export const anchorUrl = (slug: string) => `${SERVICES_URL}#${slug}`;

export const formatPrice = (price: Engagement["price"]) =>
	`From ${new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: price.currency,
		maximumFractionDigits: 0,
	}).format(price.from)}${price.per === "month" ? "/month" : ""}`;

// schema.org JSON-LD -------------------------------------------------------
//
// Every name, description and price below is text on /services:
// - each service is a Service at #<service>;
// - the OfferCatalog mirrors the page: one nested catalog per category, and
//   one for "How we work", which holds an Offer per engagement.
// The Organization links the catalog with hasOfferCatalog (layout.tsx).

const provider = { "@id": ORGANIZATION_ID };

function engagementLd({ slug, name, description, price }: Engagement) {
	return {
		"@type": "Offer",
		"@id": anchorUrl(slug),
		name,
		description,
		url: anchorUrl(slug),
		seller: provider,
		priceSpecification: {
			"@type": price.per ? "UnitPriceSpecification" : "PriceSpecification",
			minPrice: price.from,
			priceCurrency: price.currency,
			...(price.per ? { unitCode: "MON" } : {}),
		},
		itemOffered: {
			"@type": "Service",
			name,
			provider,
			areaServed: "Worldwide",
		},
	};
}

function serviceLd(category: ServiceCategory, service: Service) {
	return {
		"@type": "Service",
		"@id": anchorUrl(service.slug),
		name: service.name,
		description: service.description,
		category: category.name,
		provider,
		areaServed: "Worldwide",
		url: anchorUrl(service.slug),
	};
}

/** JSON-LD for /services: the services, grouped by category, and the offers */
export function servicesJsonLd() {
	return {
		"@context": "https://schema.org",
		"@graph": [
			...SERVICE_CATEGORIES.flatMap((category) =>
				category.services.map((service) => serviceLd(category, service)),
			),
			{
				"@type": "OfferCatalog",
				"@id": CATALOG_ID,
				name: "Bread Cooperative services",
				itemListElement: [
					...SERVICE_CATEGORIES.map((category) => ({
						"@type": "OfferCatalog",
						"@id": anchorUrl(category.slug),
						name: category.name,
						itemListElement: category.services.map((service) => ({
							"@id": anchorUrl(service.slug),
						})),
					})),
					{
						"@type": "OfferCatalog",
						"@id": anchorUrl("how-we-work"),
						name: "How we work",
						itemListElement: ENGAGEMENTS.map(engagementLd),
					},
				],
			},
		],
	};
}

/** Markdown summary of the services for /llms.txt */
export function servicesMarkdown() {
	return [
		"## Services",
		"",
		...SERVICE_CATEGORIES.flatMap((category) => [
			`### [${category.name}](${anchorUrl(category.slug)})`,
			"",
			...category.services.map(
				(service) =>
					`- **[${service.name}](${anchorUrl(service.slug)})**: ${service.description}`,
			),
			"",
		]),
		"## How we work",
		"",
		...ENGAGEMENTS.map(
			(engagement) =>
				`- **[${engagement.name}](${anchorUrl(engagement.slug)})** (${formatPrice(engagement.price).toLowerCase()}): ${engagement.description}`,
		),
		"",
		...PRINCIPLES.map(
			(principle) => `- ${principle.title} ${principle.description}`,
		),
	].join("\n");
}
