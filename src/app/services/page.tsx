import type { Metadata } from "next";
import { Footer } from "@/components/Footer/Footer";
import { Navbar } from "@/components/Navbar/Navbar";
import Hero from "./_components/hero";
import WhatWeCanDevelop from "./_components/what-we-can-develop";
import FAQ from "./_components/faq";
import { ORGANIZATION_ID, servicesJsonLd } from "@/data/services";
import IndustryClients from "./_components/industry-clients";
import HowWeDeliver from "./_components/how-we-deliver";
import FinalCTA from "./_components/final-cta";
import Testimonials, { TESTIMONIALS } from "./_components/testimonials";

const description =
	"Worker-owned development cooperative. Smart contract development, stablecoins and community finance protocols, Web3 app design and frontend, private messaging bots and AI assistants, workshops and technical writing. Trusted by the Ethereum Foundation, Stellar, Optimism and European Commission-funded projects.";

export const metadata: Metadata = {
	title: "Services",
	description,
	alternates: { canonical: "/services" },
	openGraph: {
		title: "Services | Bread Cooperative",
		description,
		url: "/services",
		siteName: "Bread Cooperative",
		type: "website",
	},
};

// Page-level structured data, built from the same data the page renders
// (src/data/services.ts and TESTIMONIALS) so there is one source of truth.
const reviewsLd = TESTIMONIALS.map((testimonial) => ({
	"@context": "https://schema.org",
	"@type": "Review",
	itemReviewed: { "@id": ORGANIZATION_ID },
	author: {
		"@type": "Person",
		name: testimonial.name,
		worksFor: { "@type": "Organization", name: testimonial.role },
	},
	reviewBody: testimonial.quote,
}));

const breadcrumbLd = {
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{ "@type": "ListItem", position: 1, name: "Home", item: "https://bread.coop/" },
		{
			"@type": "ListItem",
			position: 2,
			name: "Services",
			item: "https://bread.coop/services",
		},
	],
};

const pageJsonLd = [...servicesJsonLd(), ...reviewsLd, breadcrumbLd];

const Page = () => {
	return (
		<div className="min-h-screen overflow-x-hidden bg-paper-main flex flex-col">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
			/>
			<Navbar static />
			<main>
				<Hero />
				<WhatWeCanDevelop />
				<IndustryClients />
				<Testimonials />
				<HowWeDeliver />
				<FAQ />
				<FinalCTA />
			</main>
			<Footer />
		</div>
	);
};

export default Page;
