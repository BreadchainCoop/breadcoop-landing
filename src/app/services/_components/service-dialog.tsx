"use client";

import { XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * A category overview or a service description in a native <dialog>. The
 * content is rendered on the server, so it is in the page HTML on load (and
 * backs the page's JSON-LD); this component only opens and closes it.
 *
 * The URL hash drives it: #<slug> opens the dialog, so every category and
 * service has a shareable link, and links between dialogs are plain
 * `href="#<slug>"` anchors.
 */
const HashDialog = ({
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
			if (open && !dialog.open) {
				dialog.showModal();
				dialog.scrollTop = 0;
			}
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
			id={`d-${slug}`}
			aria-labelledby={labelledBy}
			// A click on the backdrop lands on the dialog element itself
			onClick={(event) => {
				if (event.target === event.currentTarget)
					event.currentTarget.close();
			}}
			className="m-auto w-[min(44rem,calc(100vw-1.5rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain border border-surface-ink bg-paper-main p-0 text-surface-ink shadow-[4px_4px_0px_0px_black] backdrop:bg-surface-ink/60"
		>
			<div className="relative flex flex-col gap-4 p-6 tablet:p-8">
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

export default HashDialog;
