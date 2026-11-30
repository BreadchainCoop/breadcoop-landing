import { Body, Heading3 } from "@breadcoop/ui";
import OverlappedHeading from "@/components/overlapped-heading";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import {
	SERVICE_CATEGORIES,
	categoryPath,
	type CategorySlug,
} from "@/data/services";
import Section from "./section";

// Card accent per category (presentation only, so it lives here, not in data)
export const CATEGORY_COLORS: Record<CategorySlug, string> = {
	"software-smart-contracts": "border-primary-orange text-primary-orange",
	"community-finance": "border-primary-jade text-primary-jade",
	"websites-apps-content": "border-primary-blue text-primary-blue",
	"advisory-education-support": "border-primary-orange text-primary-orange",
};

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
						id={category.slug}
						className="bg-paper-1 flex flex-col items-start gap-5 p-4 scroll-mt-24"
					>
						<span
							className={`border bg-paper-main px-4 py-1 text-base font-bold ${
								CATEGORY_COLORS[category.slug]
							}`}
						>
							{category.kicker}
						</span>
						<div className="flex flex-col gap-4 flex-1">
							<Heading3 className="text-surface-ink">
								<Link
									href={categoryPath(category.slug)}
									className="hover:text-primary-orange"
								>
									{category.name}
								</Link>
							</Heading3>
							<Body className="text-surface-grey-2">
								{category.summary}
							</Body>
							<ul className="list-disc pl-5 text-surface-grey-2">
								{category.services.map((service) => (
									<li key={service.slug}>
										<Link
											href={`${categoryPath(category.slug)}#${service.slug}`}
											className="hover:text-primary-orange hover:underline underline-offset-2"
										>
											<Body>{service.name}</Body>
										</Link>
									</li>
								))}
							</ul>
						</div>
						<Link
							href={categoryPath(category.slug)}
							className="border border-surface-ink bg-paper-main px-4 py-1 shadow-[2px_2px_0px_0px_black] flex items-center gap-2 text-surface-ink hover:bg-paper-2 transition-colors"
						>
							<Body>
								See {category.services.length} services
							</Body>
							<ArrowRightIcon className="w-5 h-5" />
						</Link>
					</article>
				))}
			</div>
		</Section>
	);
};

export default WhatWeCanDevelop;
