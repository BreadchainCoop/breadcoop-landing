import { Body, Heading3 } from "@breadcoop/ui";
import OverlappedHeading from "@/components/overlapped-heading";
import { SERVICE_CATEGORIES } from "@/data/services";
import Section from "./section";

/**
 * Each category and service has its slug as an id, so bread.coop/services#<slug>
 * links to it. The page's JSON-LD uses the same addresses.
 */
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
						className="bg-paper-1 flex scroll-mt-24 flex-col gap-4 p-5"
					>
						<Heading3 className="text-surface-ink">
							{category.name}
						</Heading3>
						<dl className="flex flex-col gap-4">
							{category.services.map((service) => (
								<div
									key={service.slug}
									id={service.slug}
									className="scroll-mt-24"
								>
									<dt className="font-bold text-surface-ink">
										{service.name}
									</dt>
									<dd>
										<Body className="text-surface-grey-2">
											{service.description}
										</Body>
									</dd>
								</div>
							))}
						</dl>
					</article>
				))}
			</div>
		</Section>
	);
};

export default WhatWeCanDevelop;
