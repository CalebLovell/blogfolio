import { Popover, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/solid";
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
	return (
		<Popover className="relative">
			{({ open }) => (
				<>
					<Popover.Button className="group ml-2 inline-flex items-center rounded-md p-2 text-base font-medium text-gray-200 hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none">
						<span>{title}</span>
						<ChevronDownIcon
							className="ml-2 h-5 w-5 text-gray-200"
							aria-hidden="true"
						/>
					</Popover.Button>
					<Transition
						show={open}
						as={React.Fragment}
						enter="transition ease-out duration-200"
						enterFrom="opacity-0 translate-y-1"
						enterTo="opacity-100 translate-y-0"
						leave="transition ease-in duration-150"
						leaveFrom="opacity-100 translate-y-0"
						leaveTo="opacity-0 translate-y-1"
					>
						<Popover.Panel
							static
							className="absolute left-1/2 z-10 mt-3 -translate-x-1/2 transform px-2 sm:px-0"
						>
							<div className="flex flex-col space-y-4 overflow-hidden rounded-lg bg-gray-800 p-4 shadow-lg">
								{links.map((item) => (
									<Link
										href={item.href}
										key={item.name}
										className="w-32 rounded-md p-2 font-medium text-gray-200 transition duration-150 ease-in-out hover:bg-red-600 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-800 focus:outline-none"
									>
										<p className="text-center text-base font-medium text-gray-200">
											{item.name}
										</p>
									</Link>
								))}
							</div>
						</Popover.Panel>
					</Transition>
				</>
			)}
		</Popover>
	);
};
