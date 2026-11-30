import { Body, Heading2, Heading3 } from "@breadcoop/ui";
import Image from "next/image";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import {
	ENGAGEMENTS,
	PRINCIPLES,
	formatPrice,
	getEngagement,
	type Engagement,
} from "@/data/services";
import CTA from "./cta";

// Discovery → Project Build → Retainer, following each offer's `leadsTo`
const path: Engagement[] = [ENGAGEMENTS[0]];
while (path[path.length - 1].leadsTo)
	path.push(getEngagement(path[path.length - 1].leadsTo!));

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
							One dedicated team from the cooperative, working in
							the open from the first call to launch. Pick the way
							in that fits where you are.
						</Body>
					</div>
				</div>

				{/*
				 * Each offer is a bordered card with labelled rows. On wider
				 * screens the cards share row tracks (subgrid), so prices,
				 * terms and lists line up across the three columns.
				 */}
				<div className="mt-16 grid gap-6 tablet:grid-cols-3 tablet:gap-x-6 tablet:gap-y-0">
					{ENGAGEMENTS.map((engagement) => (
						<article
							key={engagement.slug}
							id={engagement.slug}
							className="relative grid scroll-mt-24 gap-4 border border-surface-grey-2 bg-surface-ink/40 p-5 tablet:row-span-5 tablet:grid-rows-subgrid"
						>
							<div className="absolute right-3 top-3 opacity-20">
								<Image
									src="/logo-stroke.svg"
									alt=""
									width={180}
									height={180}
									className="h-20 w-20 xl:h-28 xl:w-28"
								/>
							</div>
							<header className="flex flex-col gap-2">
								{/* Hidden where the kind just repeats the name */}
								<Body
									className={`text-sm uppercase tracking-wide text-orange-0 ${
										engagement.kind === engagement.name
											? "hidden tablet:block tablet:invisible"
											: ""
									}`}
								>
									{engagement.kind}
								</Body>
								<Heading3 className="text-orange-1">
									{engagement.name}
								</Heading3>
								<Body
									bold
									className="text-orange-0 text-2xl leading-none"
								>
									{formatPrice(engagement.price)}
								</Body>
							</header>
							<Body className="text-paper-main">
								{engagement.bestFor}
							</Body>
							<dl className="border-t border-surface-grey-2">
								{[
									["Duration", engagement.duration],
									["Payment", engagement.payment],
								].map(([label, value]) => (
									<div
										key={label}
										className="flex justify-between gap-4 border-b border-surface-grey-2 py-2"
									>
										<dt className="text-sm uppercase tracking-wide text-orange-0">
											{label}
										</dt>
										<dd className="text-right text-paper-main">
											{value}
										</dd>
									</div>
								))}
							</dl>
							<div>
								<Body className="text-sm uppercase tracking-wide text-orange-0">
									Includes
								</Body>
								<ul className="mt-2 list-disc pl-5 text-paper-main">
									{engagement.includes.map((item) => (
										<li key={item}>
											<Body>{item}</Body>
										</li>
									))}
								</ul>
							</div>
							<div className="border-t border-surface-grey-2 pt-4">
								<Body className="text-sm uppercase tracking-wide text-orange-0">
									You leave with
								</Body>
								<Body className="mt-1 text-paper-main">
									{engagement.outcome}
								</Body>
							</div>
						</article>
					))}
				</div>

				<div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-paper-main">
					<Body bold className="text-orange-1">
						A typical path:
					</Body>
					{path.map((engagement, index) => (
						<span key={engagement.slug} className="flex items-center gap-3">
							{index > 0 && (
								<ArrowRightIcon
									aria-label="then"
									className="h-4 w-4 text-orange-0"
								/>
							)}
							<a
								href={`#${engagement.slug}`}
								className="underline underline-offset-2 hover:text-orange-1"
							>
								<Body>{engagement.name}</Body>
							</a>
						</span>
					))}
				</div>
				<Body className="mt-2 text-paper-2">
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
