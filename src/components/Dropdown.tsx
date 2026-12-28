import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import * as React from "react";

type Props = {
	title: string;
	links: {
		name: string;
		href: string;
	}[];
};

export const Dropdown = ({ title, links }: Props) => {
	const [isOpen, setIsOpen] = React.useState(false);
	const container = React.useRef<HTMLDivElement>(null);
	const button = React.useRef<HTMLButtonElement>(null);

	React.useEffect(() => {
		if (!isOpen) return;
		const closeOnOutsideClick = (event: PointerEvent) => {
			if (!container.current?.contains(event.target as Node)) setIsOpen(false);
		};
		document.addEventListener("pointerdown", closeOnOutsideClick);
		return () =>
			document.removeEventListener("pointerdown", closeOnOutsideClick);
	}, [isOpen]);

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: only listens for keys and focus on the button and links inside
		<div
			ref={container}
			className="relative"
			onKeyDown={(event) => {
				if (event.key !== "Escape" || !isOpen) return;
				setIsOpen(false);
				button.current?.focus();
			}}
			onBlur={(event) => {
				// Something outside the menu got the focus
				if (
					event.relatedTarget &&
					!event.currentTarget.contains(event.relatedTarget)
				)
					setIsOpen(false);
			}}
		>
			<button
				ref={button}
				type="button"
				aria-expanded={isOpen}
				onClick={() => setIsOpen(!isOpen)}
				className="group ml-2 inline-flex items-center rounded-md p-2 text-base font-medium text-gray-200 hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-hidden"
			>
				<span>{title}</span>
				<ChevronDownIcon
					className="ml-2 h-5 w-5 text-gray-200"
					aria-hidden="true"
				/>
			</button>
			{isOpen && (
				<div className="absolute left-1/2 z-10 mt-3 -translate-x-1/2 transform px-2 sm:px-0">
					<div className="appear flex flex-col space-y-4 overflow-hidden rounded-lg bg-gray-800 p-4 shadow-lg">
						{links.map((item) => (
							<Link
								href={item.href}
								key={item.name}
								onClick={() => setIsOpen(false)}
								className="w-32 rounded-md p-2 font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-hidden"
							>
								<p className="text-center text-base font-medium text-gray-200">
									{item.name}
								</p>
							</Link>
						))}
					</div>
				</div>
			)}
		</div>
	);
};
