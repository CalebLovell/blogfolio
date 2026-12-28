import {
	ChatBubbleOvalLeftEllipsisIcon,
	FolderOpenIcon,
	MapIcon,
	MusicalNoteIcon,
} from "@heroicons/react/24/outline";

const sections = [
	{
		title: "My Portfolio",
		href: "/portfolio",
		icon: <FolderOpenIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "My Travel Map",
		href: "/personal/map",
		icon: <MapIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "Music Playlists",
		href: "/personal/music",
		icon: <MusicalNoteIcon strokeWidth={2} className="h-6 w-6" />,
	},
	{
		title: "Say Hi",
		href: "/contact",
		icon: (
			<ChatBubbleOvalLeftEllipsisIcon strokeWidth={2} className="h-6 w-6" />
		),
	},
];

export const LatestPages = () => {
	return (
		<div className="w-full">
			<h3 className="mt-4 text-2xl font-semibold tracking-tight text-gray-200">
				Personal Pages
			</h3>
			<p className="mt-1 mb-4 text-sm font-semibold text-gray-400">
				Check out some of my other links below!
			</p>
			<div className="grid grid-cols-2 gap-x-4 gap-y-4 text-red-400 sm:grid-cols-4">
				{sections.map((x) => (
					<a
						key={x.title}
						href={x.href}
						className="flex h-full w-full flex-col items-center justify-center rounded-md bg-gray-800 px-1 py-4 transition duration-75 ease-in-out hover:scale-110 hover:bg-gray-700"
					>
						{x.icon}
						<p className="mt-2 text-center font-semibold text-gray-200">
							{x.title}
						</p>
					</a>
				))}
			</div>
		</div>
	);
};
