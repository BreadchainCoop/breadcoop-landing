import { Body } from "@breadcoop/ui";
import OverlappedHeading from "@/components/overlapped-heading";
import { FAQ as FAQ_ITEMS } from "@/data/services";
import Section from "./section";

/** Rendered from the same data as the page's FAQPage JSON-LD. */
const FAQ = () => {
	return (
		<Section id="faq">
			<OverlappedHeading
				title="QUESTIONS"
				subTitle="Before you get in touch"
				titleClassName="text-primary-orange"
			/>
			<div className="flex flex-col gap-4 pt-6">
				{FAQ_ITEMS.map((item) => (
					<details
						key={item.question}
						className="group bg-paper-1 p-6 [&_summary::-webkit-details-marker]:hidden"
					>
						<summary className="flex cursor-pointer list-none items-center justify-between gap-4">
							<Body bold className="text-surface-ink">
								{item.question}
							</Body>
							<span
								aria-hidden="true"
								className="text-2xl leading-none text-primary-orange transition-transform group-open:rotate-45"
							>
								+
							</span>
						</summary>
						<Body className="mt-4 text-surface-grey-2">
							{item.answer}
						</Body>
					</details>
				))}
			</div>
		</Section>
	);
};

export default FAQ;
