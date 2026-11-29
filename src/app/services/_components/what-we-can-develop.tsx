import { Body, Heading3 } from "@breadcoop/ui";
import OverlappedHeading from "@/components/overlapped-heading";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { LINKS } from "@/constants/links";
import {
	PORTFOLIO,
	SERVICES,
	portfolioUrl,
	type ChipColor,
} from "@/data/services";
import Section from "./section";

const CHIP_COLORS: Record<ChipColor, string> = {
	orange: "border-primary-orange text-primary-orange",
	jade: "border-primary-jade text-primary-jade",
	blue: "border-primary-blue text-primary-blue",
};

const WhatWeCanDevelop = () => {
	return (
		<Section id="what-we-develop">
			<OverlappedHeading
				title="WHAT WE DEVELOP"
				subTitle="Working software for communities and cooperatives"
				titleClassName="text-primary-orange text-right"
				subTitleClassName="text-left mr-auto ml-0"
			/>
			<div className="grid gap-6 tablet:grid-cols-2 tablet:gap-x-[3.25rem] tablet:gap-y-12 pt-6">
				{SERVICES.map((service) => (
					<article
						key={service.slug}
						id={service.slug}
						className="bg-paper-1 flex flex-col items-start gap-5 p-4 scroll-mt-24"
					>
						<span
							className={`border bg-paper-main px-4 py-1 text-base font-bold ${
								CHIP_COLORS[service.chipColor]
							}`}
						>
							{service.chip}
						</span>
						<div className="flex flex-col gap-4 flex-1">
							<Heading3 className="text-surface-ink">
								{service.name}
							</Heading3>
							<Body className="text-surface-grey-2">
								{service.summary}
							</Body>
							<div>
								<Body bold className="text-surface-ink">
									You get
								</Body>
								<ul className="mt-1 list-disc pl-5 text-surface-grey-2">
									{service.deliverables.map((item) => (
										<li key={item}>
											<Body>{item}</Body>
										</li>
									))}
								</ul>
							</div>
							<div>
								<Body bold className="text-surface-ink">
									Our work
								</Body>
								<ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
									{service.portfolio.map((slug) => (
										<li key={slug}>
											<a
												href={portfolioUrl(slug)}
												target="_blank"
												rel="noopener noreferrer"
												className="text-orange-2 underline underline-offset-2 hover:text-primary-orange"
											>
												<Body>{PORTFOLIO[slug]}</Body>
											</a>
										</li>
									))}
								</ul>
							</div>
						</div>
						<Link
							href={LINKS.servicesForm}
							target="_blank"
							rel="noopener noreferrer"
							className="border border-surface-ink bg-paper-main px-4 py-1 shadow-[2px_2px_0px_0px_black] flex items-center gap-2 text-surface-ink hover:bg-paper-2 transition-colors"
						>
							<Body>Start a project</Body>
							<ArrowUpRightIcon className="w-5 h-5" />
						</Link>
					</article>
				))}
			</div>
		</Section>
	);
};

export default WhatWeCanDevelop;
