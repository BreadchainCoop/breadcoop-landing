import { Body, Heading2, Heading3 } from "@breadcoop/ui";
import Image from "next/image";
import { ENGAGEMENTS, PRINCIPLES, formatPrice } from "@/data/services";
import CTA from "./cta";

const HowWeDeliver = () => {
	return (
		<section
			id="how-we-work"
			className="relative bg-surface-ink overflow-hidden"
		>
			{/* Background texture */}
			<div className="absolute inset-0 z-0 opacity-20">
				<Image
					src="/laser-print-texture.jpg"
					alt=""
					fill
					className="object-cover"
				/>
			</div>
			<div className="relative z-10 mx-auto max-w-7xl px-4 py-12 xl:px-16 xl:py-20">
				<div className="grid gap-10 tablet:grid-cols-2 tablet:items-start">
					{/* Team photo, desaturated like the design */}
					<div className="relative bg-surface-grey-2">
						<Image
							src="/services-team.png"
							alt="The Bread Cooperative team"
							width={1024}
							height={513}
							className="h-auto w-full"
						/>
						<div className="absolute inset-0 bg-paper-0 mix-blend-color" />
					</div>
					<div className="flex flex-col gap-8 tablet:items-end tablet:text-left">
						<Heading2 className="uppercase text-primary-orange">
							How we work
						</Heading2>
						<Body className="text-paper-main tablet:max-w-[31.625rem]">
							You&apos;ll have one team from the cooperative, working
							in the open from the first call to launch. Pick the
							option that fits where you are.
						</Body>
					</div>
				</div>

				{/*
				 * One card per engagement: how we work together, what it costs
				 * and what to expect. From tablet up the cards share row tracks
				 * (subgrid), so the rows line up across the three columns.
				 */}
				<div className="mt-16 grid gap-y-10 tablet:grid-cols-3 tablet:gap-x-12 tablet:gap-y-0">
					{ENGAGEMENTS.map((engagement) => (
						<article
							key={engagement.slug}
							id={engagement.slug}
							className="relative isolate grid scroll-mt-24 gap-4 border-t border-surface-grey-2 pt-5 tablet:row-span-3 tablet:grid-rows-subgrid"
						>
							{/* Brand detail, behind the text */}
							<Image
								src="/logo-stroke.svg"
								alt=""
								width={180}
								height={180}
								className="pointer-events-none absolute right-0 top-4 -z-10 h-[7.5rem] w-[7.5rem] opacity-30 xl:h-[11.25rem] xl:w-[11.25rem]"
							/>
							<header>
								<Body className="text-orange-0">
									{engagement.kind}
								</Body>
								<Heading3 className="text-orange-1">
									{engagement.name}
								</Heading3>
								<Body
									bold
									className="mt-2 text-orange-0 text-2xl leading-none"
								>
									{formatPrice(engagement.price)}
								</Body>
								<Body className="mt-1 text-paper-2">
									{engagement.duration}
								</Body>
							</header>
							<Body className="text-paper-main">
								{engagement.description}
							</Body>
							<div>
								<Body bold className="text-orange-1">
									What to expect
								</Body>
								<ul className="mt-1 list-disc pl-5 text-paper-main">
									{engagement.expect.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							</div>
						</article>
					))}
				</div>
				<Body className="mt-8 text-paper-2">
					All prices are starting prices.
				</Body>

				<ul className="mt-16 grid gap-6 border-t border-surface-grey-2 pt-10 tablet:grid-cols-3 tablet:gap-16">
					{PRINCIPLES.map((principle) => (
						<li key={principle.title}>
							<Body bold className="text-orange-1">
								{principle.title}
							</Body>
							<Body className="text-paper-main">
								{principle.description}
							</Body>
						</li>
					))}
				</ul>

				<CTA />
			</div>
		</section>
	);
};

export default HowWeDeliver;
