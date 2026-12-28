import { Dialog, Transition } from "@headlessui/react";
import {
	BookOpenIcon,
	ChatIcon,
	CodeIcon,
	FolderOpenIcon,
	HomeIcon,
	MapIcon,
	MusicNoteIcon,
	XIcon,
} from "@heroicons/react/outline";
import { useStore } from "@utils/store";
import NextLink from "next/link";
import * as React from "react";

export const Sidebar = () => {
	const isOpen = useStore((state) => state.sidebarIsOpen);
	const setIsOpen = useStore((state) => state.setSidebarIsOpen);
	const initialFocusRef = React.useRef(null);

	return (
		<Transition.Root show={isOpen} as={React.Fragment}>
			<Dialog
				as="div"
				initialFocus={initialFocusRef}
				static
				className="fixed inset-0 overflow-hidden"
				open={isOpen}
				onClose={setIsOpen}
			>
				<Transition.Child
					as={React.Fragment}
					enter="ease-in-out duration-500"
					enterFrom="opacity-0"
					enterTo="opacity-100"
					leave="ease-in-out duration-500"
					leaveFrom="opacity-100"
					leaveTo="opacity-0"
				>
					<div
						className="bg-opacity-75 absolute inset-0 mt-1 bg-gray-700 transition-opacity"
						aria-hidden="true"
					/>
				</Transition.Child>
				<div className="h-1 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500" />
				<div className="fixed inset-y-0 left-0 flex">
					<Transition.Child
						as={React.Fragment}
						enter="transform transition ease-in-out duration-500"
						enterFrom="-translate-x-full"
						enterTo="translate-x-0"
						leave="transform transition ease-in-out duration-500"
						leaveFrom="translate-x-0"
						leaveTo="-translate-x-full"
					>
						<Dialog.Panel
							className="relative mt-1 flex w-80 flex-col items-end bg-gray-900 text-gray-200"
							style={{ overflow: "hidden" }}
						>
							<div className="flex h-full w-full flex-col items-end space-y-4 px-3 pt-2">
								<div className="mt-2 mb-4 flex w-full items-center justify-end text-center font-medium text-gray-200">
									<button
										onClick={() => setIsOpen(false)}
										ref={initialFocusRef}
										className="rounded-md p-2 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none"
									>
										<span className="sr-only">Close sidebar nav</span>
										<XIcon className="h-6 w-6" aria-hidden="true" />
									</button>
								</div>
								{mobileNavItems.map((x) => (
									<NextLink
										href={x.href}
										key={x.title}
										className="flex w-full items-center justify-between rounded-md bg-gray-800 p-2 text-center font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none"
										onClick={() => setIsOpen(false)}
									>
										{x.title}
										{x.icon}
									</NextLink>
								))}
							</div>
						</Dialog.Panel>
					</Transition.Child>
				</div>
			</Dialog>
		</Transition.Root>
	);
};

export const mobileNavItems = [
	{
		title: "Home",
		href: "/",
		icon: <HomeIcon className="h-6 w-6" />,
	},
	{
		title: "Blog",
		href: "/blog",
		icon: <BookOpenIcon className="h-6 w-6" />,
	},
	{
		title: "Portfolio",
		href: "/portfolio",
		icon: <FolderOpenIcon className="h-6 w-6" />,
	},
	{
		title: "Tech Stack",
		href: "/personal/tech",
		icon: <CodeIcon className="h-6 w-6" />,
	},
	{
		title: "Travel",
		href: "/personal/map",
		icon: <MapIcon className="h-6 w-6" />,
	},
	{
		title: "Music",
		href: "/personal/music",
		icon: <MusicNoteIcon className="h-6 w-6" />,
	},
	{
		title: "Contact",
		href: "/contact",
		icon: <ChatIcon className="h-6 w-6" />,
	},
];
