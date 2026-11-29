import { Body, Heading2, Heading3 } from "@breadcoop/ui";
import Image from "next/image";
import { OFFERINGS, PRINCIPLES, formatPrice } from "@/data/services";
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
							One dedicated team from the cooperative, working in
							the open from the first call to launch. Pick the way
							in that fits where you are.
						</Body>
					</div>
				</div>

				<div className="mt-16 grid gap-12 tablet:grid-cols-3 tablet:gap-16">
					{OFFERINGS.map((offering) => (
						<div
							key={offering.slug}
							id={offering.slug}
							className="relative flex flex-col gap-5"
						>
							<div className="absolute right-0 top-0 opacity-30">
								<Image
									src="/logo-stroke.svg"
									alt=""
									width={180}
									height={180}
									className="h-[7.5rem] w-[7.5rem] xl:h-[11.25rem] xl:w-[11.25rem]"
								/>
							</div>
							<Heading3 className="text-orange-1">
								{offering.name}
							</Heading3>
							<Body
								bold
								className="text-orange-0 text-2xl leading-none"
							>
								{offering.price
									? formatPrice(offering.price)
									: "Quoted after discovery"}
							</Body>
							<Body className="text-paper-main">
								<strong>{offering.format}.</strong>{" "}
								{offering.bestFor}
							</Body>
							<ul className="list-disc pl-5 text-paper-main">
								{offering.includes.map((item) => (
									<li key={item}>
										<Body>{item}</Body>
									</li>
								))}
							</ul>
							{offering.priceNote && (
								<Body className="text-orange-0">
									{offering.priceNote}
								</Body>
							)}
						</div>
					))}
				</div>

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
