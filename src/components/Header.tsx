import { Dropdown } from "@components/Dropdown";
import {
	BookOpenIcon,
	ChatIcon,
	FolderOpenIcon,
	MapIcon,
	MenuAlt2Icon,
	MusicNoteIcon,
} from "@heroicons/react/outline";
import { useStore } from "@utils/store";
import NextLink from "next/link";
import type * as React from "react";

export const Header = () => {
	const isOpen = useStore((state) => state.sidebarIsOpen);
	const setIsOpen = useStore((state) => state.setSidebarIsOpen);

	return (
		<header className="flex h-14 items-center justify-between p-2 sm:p-0">
			<div className="hidden h-full items-center justify-between sm:flex">
				<NextLink
					href="/"
					className="rounded-md p-2 text-center font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none sm:mx-2 lg:px-4"
				>
					Home
				</NextLink>
			</div>
			<nav className="flex h-full items-center justify-between">
				<button
					className="block rounded-md p-2 text-center font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none sm:mx-2 sm:hidden lg:px-4"
					onClick={() => setIsOpen(!isOpen)}
				>
					<span className="sr-only">Open menu</span>
					<MenuAlt2Icon className="h-6 w-6" aria-hidden="true" />
				</button>

				<div className="hidden sm:flex">
					{desktopNavItems.map((x) =>
						x.type === "link" ? (
							<NextLink
								href={x.href}
								key={x.title}
								className="mx-1 rounded-md p-2 text-center font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none sm:mx-2 lg:px-4"
							>
								{x.title}
							</NextLink>
						) : x.type === "dropdown" ? (
							<Dropdown title={x.title} links={x.links} key={x.title} />
						) : null,
					)}
				</div>
			</nav>
		</header>
	);
};

type LinkItem = {
	type: `link`;
	title: string;
	href: string;
	icon: React.ReactNode;
};

type DropdownItem = {
	type: `dropdown`;
	title: string;
	links: {
		name: string;
		href: string;
		icon: React.ReactNode;
	}[];
};

type NavItems = Array<LinkItem | DropdownItem>;

export const desktopNavItems: NavItems = [
	{
		type: "link",
		title: "Blog",
		href: "/blog",
		icon: <BookOpenIcon className="h-6 w-6" />,
	},
	{
		type: "link",
		title: "Portfolio",
		href: "/portfolio",
		icon: <FolderOpenIcon className="h-6 w-6" />,
	},
	{
		type: "dropdown",
		title: "Personal",
		links: [
			{
				name: "Tech Stack",
				href: "/personal/tech",
				icon: <ChatIcon className="h-6 w-6" />,
			},
			{
				name: "Travel",
				href: "/personal/map",
				icon: <MapIcon className="h-6 w-6" />,
			},
			{
				name: "Music",
				href: "/personal/music",
				icon: <MusicNoteIcon className="h-6 w-6" />,
			},
		],
	},
	{
		type: "link",
		title: "Contact",
		href: "/contact",
		icon: <ChatIcon className="h-6 w-6" />,
	},
];
