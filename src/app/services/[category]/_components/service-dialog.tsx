"use client";

import { XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, type ReactNode } from "react";

export const dialogId = (slug: string) => `d-${slug}`;

/**
 * Full service description in a native <dialog>. The content is rendered on
 * the server, so it is in the page HTML on load (and crawled with the page);
 * this component only opens and closes it. #<slug> in the URL opens it, so
 * every service has a shareable link.
 */
export const ServiceDialog = ({
	slug,
	labelledBy,
	children,
}: {
	slug: string;
	labelledBy: string;
	children: ReactNode;
}) => {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;

		const syncWithHash = () => {
			const open = window.location.hash === `#${slug}`;
			if (open && !dialog.open) dialog.showModal();
			if (!open && dialog.open) dialog.close();
		};
		// Clear the hash when closed with Esc, the close button or the backdrop
		const onClose = () => {
			if (window.location.hash === `#${slug}`) {
				history.replaceState(
					null,
					"",
					window.location.pathname + window.location.search,
				);
			}
		};

		syncWithHash();
		window.addEventListener("hashchange", syncWithHash);
		dialog.addEventListener("close", onClose);
		return () => {
			window.removeEventListener("hashchange", syncWithHash);
			dialog.removeEventListener("close", onClose);
		};
	}, [slug]);

	return (
		<dialog
			ref={ref}
			id={dialogId(slug)}
			aria-labelledby={labelledBy}
			// A click on the backdrop lands on the dialog element itself
			onClick={(event) => {
				if (event.target === event.currentTarget)
					event.currentTarget.close();
			}}
			className="m-auto w-[min(44rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain border border-surface-ink bg-paper-main p-0 text-surface-ink shadow-[4px_4px_0px_0px_black] backdrop:bg-surface-ink/60"
		>
			<div className="relative flex flex-col gap-5 p-6 tablet:p-8">
				<form method="dialog" className="absolute right-3 top-3">
					<button
						aria-label="Close"
						className="flex h-10 w-10 items-center justify-center text-surface-ink hover:text-primary-orange"
					>
						<XIcon className="h-6 w-6" />
					</button>
				</form>
				{children}
			</div>
		</dialog>
	);
};

/** "Read more" on a service card: opens its dialog by setting the hash. */
export const OpenServiceButton = ({
	slug,
	label,
	children,
}: {
	slug: string;
	label: string;
	children: ReactNode;
}) => (
	<a
		href={`#${slug}`}
		aria-haspopup="dialog"
		aria-label={label}
		className="border border-surface-ink bg-paper-main px-4 py-1 shadow-[2px_2px_0px_0px_black] text-surface-ink hover:bg-paper-2 transition-colors"
	>
		{children}
	</a>
);
