import { Body, Heading3 } from "@breadcoop/ui";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import OverlappedHeading from "@/components/overlapped-heading";
import { LINKS } from "@/constants/links";
import {
	PORTFOLIO,
	SERVICE_CATEGORIES,
	categoryPortfolio,
	formatPrice,
	getEngagement,
	portfolioUrl,
	type CategorySlug,
	type PortfolioSlug,
	type Service,
	type ServiceCategory,
} from "@/data/services";
import HashDialog from "./service-dialog";
import Section from "./section";

// List-marker colour per category (presentation only, so it lives here)
const MARKER: Record<CategorySlug, string> = {
	"software-smart-contracts": "bg-primary-orange",
	"community-finance": "bg-primary-jade",
	"websites-apps-content": "bg-primary-blue",
	"advisory-education-support": "bg-primary-orange",
};

const ACCENT: Record<CategorySlug, string> = {
	"software-smart-contracts": "border-primary-orange",
	"community-finance": "border-primary-jade",
	"websites-apps-content": "border-primary-blue",
	"advisory-education-support": "border-primary-orange",
};

const textLink =
	"underline decoration-surface-ink/25 underline-offset-[3px] hover:text-primary-orange hover:decoration-primary-orange";
const pill =
	"inline-block border border-surface-ink bg-paper-main px-3 py-0.5 text-surface-ink transition-colors hover:bg-surface-ink hover:text-paper-main";
const button =
	"self-start border border-surface-ink px-4 py-1 shadow-[2px_2px_0px_0px_black] flex items-center gap-2 transition-colors";

const OurWork = ({ slugs }: { slugs: PortfolioSlug[] }) => (
	<section>
		<h4 className="text-h5 text-surface-ink">Our work</h4>
		<ul className="mt-2 flex flex-wrap gap-2">
			{slugs.map((slug) => (
				<li key={slug}>
					<a
						href={portfolioUrl(slug)}
						target="_blank"
						rel="noopener noreferrer"
						className={pill}
					>
						{PORTFOLIO[slug]} ↗
					</a>
				</li>
			))}
		</ul>
	</section>
);

const StartButton = ({ label = "Start a project" }: { label?: string }) => (
	<Link
		href={LINKS.servicesForm}
		target="_blank"
		rel="noopener noreferrer"
		className={`${button} bg-primary-orange text-paper-main hover:bg-orange-2`}
	>
		<Body bold>{label}</Body>
		<ArrowUpRightIcon className="w-5 h-5" />
	</Link>
);

const CategoryOverview = ({ category }: { category: ServiceCategory }) => (
	<>
		<h3
			id={`t-${category.slug}`}
			className="text-h3 text-surface-ink pr-10"
		>
			{category.name}
		</h3>
		<Body className="text-surface-ink">{category.intro}</Body>
		<p className={`border-l-[3px] pl-3 ${ACCENT[category.slug]}`}>
			<strong>Good for:</strong> {category.goodFor}
		</p>
		<section>
			<h4 className="text-h5 text-surface-ink">Services</h4>
			<ul className="mt-2 flex flex-col gap-2">
				{category.services.map((service) => (
					<li key={service.slug} className="bg-paper-1 px-4 py-3">
						<a
							href={`#${service.slug}`}
							className={`font-bold ${textLink}`}
						>
							{service.name}
						</a>
						<Body className="mt-1 text-surface-grey-2">
							{service.summary}
						</Body>
					</li>
				))}
			</ul>
		</section>
		<OurWork slugs={categoryPortfolio(category)} />
		<StartButton />
	</>
);

const ServiceDetail = ({
	category,
	service,
}: {
	category: ServiceCategory;
	service: Service;
}) => (
	<>
		<a href={`#${category.slug}`} className={`self-start pr-10 ${textLink}`}>
			← {category.name}
		</a>
		<div>
			<h3 id={`t-${service.slug}`} className="text-h3 text-surface-ink pr-10">
				{service.headline ?? service.name}
			</h3>
			{service.headline && (
				<Body className="mt-1 text-surface-grey-2">{service.name}</Body>
			)}
		</div>
		<Body className="text-surface-ink">{service.intro}</Body>
		{service.sections.map((section, index) => (
			<section key={section.heading ?? index}>
				<h4 className="text-h5 text-surface-ink">
					{section.heading ?? "What's included"}
				</h4>
				{section.audience && (
					<Body className="mt-1 text-surface-grey-2">
						For: {section.audience}
					</Body>
				)}
				<dl className="mt-2 flex flex-col gap-2">
					{section.items.map((item) => (
						<div key={item.name}>
							<dt className="font-bold">{item.name}</dt>
							<dd className="text-surface-grey-2">
								{item.description}
							</dd>
						</div>
					))}
				</dl>
			</section>
		))}
		<section>
			<h4 className="text-h5 text-surface-ink">Pricing</h4>
			<ul className="mt-2 flex flex-wrap gap-2">
				{Array.isArray(service.delivery) ? (
					service.delivery.map((slug) => {
						const engagement = getEngagement(slug);
						return (
							<li key={slug}>
								<a href={`#${slug}`} className={pill}>
									{engagement.name} ·{" "}
									{formatPrice(engagement.price).toLowerCase()}
								</a>
							</li>
						);
					})
				) : (
					<li className="border border-surface-ink px-3 py-0.5">
						{service.delivery.pricing}
					</li>
				)}
			</ul>
			{(service.format || service.pricingNote) && (
				<Body className="mt-2 text-surface-grey-2">
					{[service.format, service.pricingNote]
						.filter(Boolean)
						.join(". ")}
				</Body>
			)}
		</section>
		<OurWork slugs={service.portfolio} />
		<StartButton label={service.cta} />
	</>
);

const WhatWeCanDevelop = () => {
	return (
		<Section id="what-we-develop">
			<OverlappedHeading
				title="WHAT WE CAN DEVELOP"
				subTitle="We solve real problems with working software"
				titleClassName="text-primary-orange text-right"
				subTitleClassName="text-left mr-auto ml-0"
			/>
			<div className="grid gap-6 tablet:grid-cols-2 tablet:gap-x-[3.25rem] tablet:gap-y-12 pt-6">
				{SERVICE_CATEGORIES.map((category) => (
					<article
						key={category.slug}
						className="bg-paper-1 flex flex-col gap-4 p-5"
					>
						<Heading3 className="text-surface-ink">
							{category.name}
						</Heading3>
						<Body className="text-surface-grey-2">
							{category.summary}
						</Body>
						<ul className="flex flex-1 flex-col gap-1.5">
							{category.services.map((service) => (
								<li
									key={service.slug}
									className="flex items-baseline gap-2.5"
								>
									<span
										aria-hidden="true"
										className={`h-[7px] w-[7px] shrink-0 -translate-y-0.5 ${MARKER[category.slug]}`}
									/>
									<a
										href={`#${service.slug}`}
										aria-haspopup="dialog"
										className={`text-surface-ink ${textLink}`}
									>
										{service.name}
									</a>
								</li>
							))}
						</ul>
						<a
							href={`#${category.slug}`}
							aria-haspopup="dialog"
							aria-label={`Overview of ${category.name}`}
							className={`${button} bg-paper-main text-surface-ink hover:bg-paper-2`}
						>
							<Body>Overview</Body>
							<ArrowRightIcon className="w-5 h-5" />
						</a>
					</article>
				))}
			</div>

			{SERVICE_CATEGORIES.map((category) => (
				<HashDialog
					key={category.slug}
					slug={category.slug}
					labelledBy={`t-${category.slug}`}
				>
					<CategoryOverview category={category} />
				</HashDialog>
			))}
			{SERVICE_CATEGORIES.flatMap((category) =>
				category.services.map((service) => (
					<HashDialog
						key={service.slug}
						slug={service.slug}
						labelledBy={`t-${service.slug}`}
					>
						<ServiceDetail category={category} service={service} />
					</HashDialog>
				)),
			)}
		</Section>
	);
};

export default WhatWeCanDevelop;
