import { Dropdown } from "@components/Dropdown";
import { Bars3BottomLeftIcon } from "@heroicons/react/24/outline";
import { useStore } from "@utils/store";
import NextLink from "next/link";

export const Header = () => {
	const isOpen = useStore((state) => state.sidebarIsOpen);
	const setIsOpen = useStore((state) => state.setSidebarIsOpen);

	return (
		<header className="flex h-14 items-center justify-between p-2 sm:p-0">
			<div className="hidden h-full items-center justify-between sm:flex">
				<NextLink
					href="/"
					className="rounded-md p-2 text-center font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-hidden sm:mx-2 lg:px-4"
				>
					Home
				</NextLink>
			</div>
			<nav className="flex h-full items-center justify-between">
				<button
					type="button"
					aria-expanded={isOpen}
					className="block rounded-md p-2 text-center font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-hidden sm:mx-2 sm:hidden lg:px-4"
					onClick={() => setIsOpen(!isOpen)}
				>
					<span className="sr-only">Open menu</span>
					<Bars3BottomLeftIcon
						strokeWidth={2}
						className="h-6 w-6"
						aria-hidden="true"
					/>
				</button>

				<div className="hidden sm:flex">
					{desktopNavItems.map((x) =>
						x.type === "link" ? (
							<NextLink
								href={x.href}
								key={x.title}
								className="mx-1 rounded-md p-2 text-center font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-hidden sm:mx-2 lg:px-4"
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
};

type DropdownItem = {
	type: `dropdown`;
	title: string;
	links: {
		name: string;
		href: string;
	}[];
};

type NavItems = Array<LinkItem | DropdownItem>;

const desktopNavItems: NavItems = [
	{
		type: "link",
		title: "Blog",
		href: "/blog",
	},
	{
		type: "link",
		title: "Portfolio",
		href: "/portfolio",
	},
	{
		type: "dropdown",
		title: "Personal",
		links: [
			{
				name: "Tech Stack",
				href: "/personal/tech",
			},
			{
				name: "Travel",
				href: "/personal/map",
			},
			{
				name: "Music",
				href: "/personal/music",
			},
		],
	},
	{
		type: "link",
		title: "Contact",
		href: "/contact",
	},
];
