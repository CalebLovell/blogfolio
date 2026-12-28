import {
	BookOpenIcon,
	ChatBubbleOvalLeftEllipsisIcon,
	CodeBracketIcon,
	FolderOpenIcon,
	HomeIcon,
	MapIcon,
	MusicalNoteIcon,
	XMarkIcon,
} from "@heroicons/react/24/outline";
import { useStore } from "@utils/store";
import NextLink from "next/link";
import * as React from "react";

export const Sidebar = () => {
	const isOpen = useStore((state) => state.sidebarIsOpen);
	const setIsOpen = useStore((state) => state.setSidebarIsOpen);
	const dialog = React.useRef<HTMLDialogElement>(null);

	React.useEffect(() => {
		if (isOpen) dialog.current?.showModal();
		else dialog.current?.close();
	}, [isOpen]);

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: the browser already closes a dialog with the Escape key
		<dialog
			ref={dialog}
			aria-label="Menu"
			onClose={() => setIsOpen(false)}
			onClick={(event) => {
				// A click on the dialog itself, and not on something in it, is on the page behind it
				if (event.target === event.currentTarget) setIsOpen(false);
			}}
			className="sidebar m-0 h-full max-h-none w-80 max-w-full bg-gray-900 p-0 text-gray-200"
		>
			<div className="flex h-full w-full flex-col items-end space-y-4 px-3 pt-3">
				<div className="mt-2 mb-8 flex w-full items-center justify-end text-center font-medium text-gray-200">
					<button
						type="button"
						onClick={() => setIsOpen(false)}
						className="rounded-md p-2 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-hidden"
					>
						<span className="sr-only">Close menu</span>
						<XMarkIcon strokeWidth={2} className="h-6 w-6" aria-hidden="true" />
					</button>
				</div>
				{mobileNavItems.map((x) => (
					<NextLink
						href={x.href}
						key={x.title}
						className="flex w-full items-center justify-between rounded-md bg-gray-800 p-2 text-center font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-hidden"
						onClick={() => setIsOpen(false)}
					>
						{x.title}
						{x.icon}
					</NextLink>
				))}
			</div>
		</dialog>
	);
};

const mobileNavItems = [
	{
		title: "Home",
		href: "/",
		icon: <HomeIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "Blog",
		href: "/blog",
		icon: <BookOpenIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "Portfolio",
		href: "/portfolio",
		icon: <FolderOpenIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "Tech Stack",
		href: "/personal/tech",
		icon: <CodeBracketIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "Travel",
		href: "/personal/map",
		icon: <MapIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "Music",
		href: "/personal/music",
		icon: <MusicalNoteIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "Contact",
		href: "/contact",
		icon: (
			<ChatBubbleOvalLeftEllipsisIcon strokeWidth={2} className="h-6 w-6" />
		),
	},
];
