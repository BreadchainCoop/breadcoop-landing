import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Body, Heading1, Heading2, Heading3 } from "@breadcoop/ui";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { Footer } from "@/components/Footer/Footer";
import { Navbar } from "@/components/Navbar/Navbar";
import JsonLd from "@/components/json-ld";
import { LINKS } from "@/constants/links";
import {
	PORTFOLIO,
	SERVICE_CATEGORIES,
	categoryJsonLd,
	categoryPath,
	deliveryTags,
	formatPrice,
	getCategory,
	getEngagement,
	portfolioUrl,
	type Service,
} from "@/data/services";
import FinalCTA from "../_components/final-cta";
import Section from "../_components/section";
import { CATEGORY_COLORS } from "../_components/what-we-can-develop";
import {
	OpenServiceButton,
	ServiceDialog,
} from "./_components/service-dialog";

type Props = { params: Promise<{ category: string }> };

// Only the four categories exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
	return SERVICE_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const category = getCategory((await params).category);
	if (!category) return {};
	const description = `${category.summary} ${category.services
		.map((service) => service.name)
		.join(", ")}.`;
	return {
		title: category.name,
		description,
		alternates: { canonical: categoryPath(category.slug) },
		openGraph: {
			title: `${category.name} | Bread Cooperative`,
			description,
			url: categoryPath(category.slug),
			siteName: "Bread Cooperative",
			type: "website",
		},
	};
}

const Term = ({ label, children }: { label: string; children: React.ReactNode }) => (
	<div className="grid gap-1 border-b border-paper-2 py-3 tablet:grid-cols-[9rem_1fr] tablet:gap-4">
		<dt className="text-sm font-bold uppercase tracking-wide text-surface-grey-2">
			{label}
		</dt>
		<dd className="text-surface-ink">{children}</dd>
	</div>
);

const ServiceDetail = ({ service }: { service: Service }) => {
	const titleId = `t-${service.slug}`;
	return (
		<>
			<div className="flex flex-col gap-2 pr-10">
				<Body bold className="text-primary-orange">
					{service.kicker}
				</Body>
				<h2 id={titleId} className="text-h3 text-surface-ink">
					{service.headline ?? service.name}
				</h2>
				{service.headline && (
					<Body className="text-surface-grey-2">{service.name}</Body>
				)}
			</div>
			<Body className="text-surface-ink">{service.intro}</Body>
			{service.sections.map((section, index) => (
				<section
					key={section.heading ?? index}
					className="border-t border-paper-2 pt-4"
				>
					<h3 className="text-h5 text-surface-ink">
						{section.heading ?? "What's included"}
					</h3>
					{section.audience && (
						<Body className="mt-1 text-surface-grey-2">
							For: {section.audience}
						</Body>
					)}
					<dl className="mt-2 flex flex-col gap-3">
						{section.items.map((item) => (
							<div key={item.name}>
								<dt>
									<Body bold className="text-surface-ink">
										{item.name}
									</Body>
								</dt>
								<dd>
									<Body className="text-surface-grey-2">
										{item.description}
									</Body>
								</dd>
							</div>
						))}
					</dl>
				</section>
			))}
			<dl className="border-t border-paper-2">
				{service.format && <Term label="Format">{service.format}</Term>}
				{Array.isArray(service.delivery) ? (
					<Term label="Available as">
						<ul className="flex flex-col gap-1">
							{service.delivery.map((slug) => {
								const engagement = getEngagement(slug);
								return (
									<li key={slug}>
										<Link
											href={`/services#${slug}`}
											className="underline underline-offset-2 hover:text-primary-orange"
										>
											{engagement.name}
										</Link>{" "}
										<span className="text-surface-grey-2">
											({formatPrice(engagement.price).toLowerCase()})
										</span>
									</li>
								);
							})}
						</ul>
					</Term>
				) : (
					<Term label="Pricing">{service.delivery.pricing}</Term>
				)}
				<Term label="Our work">
					<ul className="flex flex-wrap gap-x-4 gap-y-1">
						{service.portfolio.map((slug) => (
							<li key={slug}>
								<a
									href={portfolioUrl(slug)}
									target="_blank"
									rel="noopener noreferrer"
									className="text-orange-2 underline underline-offset-2 hover:text-primary-orange"
								>
									{PORTFOLIO[slug]}
								</a>
							</li>
						))}
					</ul>
				</Term>
			</dl>
			<Link
				href={LINKS.servicesForm}
				target="_blank"
				rel="noopener noreferrer"
				className="self-start border border-surface-ink bg-primary-orange px-4 py-2 shadow-[2px_2px_0px_0px_black] flex items-center gap-2 text-paper-main hover:bg-orange-2 transition-colors"
			>
				<Body bold>{service.cta ?? "Start a project"}</Body>
				<ArrowUpRightIcon className="w-5 h-5" />
			</Link>
		</>
	);
};

const CategoryPage = async ({ params }: Props) => {
	const category = getCategory((await params).category);
	if (!category) notFound();
	const others = SERVICE_CATEGORIES.filter((c) => c.slug !== category.slug);

	return (
		<div className="min-h-screen overflow-x-hidden bg-paper-main flex flex-col">
			<JsonLd data={categoryJsonLd(category)} />
			<Navbar static />
			<main>
				<section className="relative bg-surface-ink overflow-hidden">
					<div className="absolute inset-0 z-0">
						<Image
							src="/grain-texture.jpg"
							alt=""
							fill
							className="object-cover"
						/>
					</div>
					<div className="page-layout relative z-10 max-w-7xl py-16 xl:py-20">
						<nav aria-label="Breadcrumb">
							<ol className="flex flex-wrap gap-2 text-paper-main">
								<li>
									<Link href="/services" className="underline underline-offset-2 hover:text-primary-orange">
										<Body>Services</Body>
									</Link>
								</li>
								<li aria-hidden="true">
									<Body>/</Body>
								</li>
								<li aria-current="page">
									<Body>{category.kicker}</Body>
								</li>
							</ol>
						</nav>
						<Heading1 className="mt-6 text-primary-orange">
							{category.name}
						</Heading1>
						<Body className="mt-6 max-w-[40rem] text-2xl leading-snug text-paper-main">
							{category.summary}
						</Body>
					</div>
				</section>

				<Section id="services">
					<div className="grid gap-6 tablet:grid-cols-2 tablet:gap-x-[3.25rem] tablet:gap-y-12">
						{category.services.map((service) => (
							<article
								key={service.slug}
								className="bg-paper-1 flex flex-col items-start gap-4 p-4"
							>
								<span
									className={`border bg-paper-main px-4 py-1 text-base font-bold ${
										CATEGORY_COLORS[category.slug]
									}`}
								>
									{service.kicker}
								</span>
								<Heading3 className="text-surface-ink">
									{service.name}
								</Heading3>
								<Body className="text-surface-grey-2 flex-1">
									{service.summary}
								</Body>
								<ul className="flex flex-wrap gap-2" aria-label="Available as">
									{deliveryTags(service).map((tag) => (
										<li
											key={tag}
											className="border border-surface-grey-2 px-2 text-sm text-surface-grey-2"
										>
											{tag}
										</li>
									))}
								</ul>
								<OpenServiceButton
									slug={service.slug}
									label={`Read more about ${service.name}`}
								>
									<Body>Read more</Body>
								</OpenServiceButton>
							</article>
						))}
					</div>
				</Section>

				<Section id="more-services">
					<Heading2 className="uppercase text-surface-ink">
						More services
					</Heading2>
					<ul className="mt-6 grid gap-4 tablet:grid-cols-3">
						{others.map((other) => (
							<li key={other.slug}>
								<Link
									href={categoryPath(other.slug)}
									className="flex h-full items-center justify-between gap-4 border border-surface-ink bg-paper-1 p-4 shadow-[2px_2px_0px_0px_black] hover:bg-paper-2 transition-colors"
								>
									<Body bold className="text-surface-ink">
										{other.name}
									</Body>
									<ArrowRightIcon className="h-5 w-5 shrink-0" />
								</Link>
							</li>
						))}
					</ul>
				</Section>

				<FinalCTA />
			</main>
			<Footer />

			{category.services.map((service) => (
				<ServiceDialog
					key={service.slug}
					slug={service.slug}
					labelledBy={`t-${service.slug}`}
				>
					<ServiceDetail service={service} />
				</ServiceDialog>
			))}
		</div>
	);
};

export default CategoryPage;
