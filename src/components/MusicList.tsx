import { SiYoutube } from "@icons-pack/react-simple-icons";
import type { MusicListType } from "@utils/music";
import Image from "next/image";

type Props = {
	list: MusicListType[0];
};

export const MusicList = ({ list }: Props) => {
	return (
		<section
			key={list.genre}
			className="flex w-full flex-col rounded-md bg-gray-800"
		>
			<a
				href={list.youtubePlaylistUrl}
				target="_blank"
				rel="noreferrer"
				className="group flex items-center justify-between p-4 transition duration-75 ease-in-out focus-within:ring-2 focus-within:ring-red-600 focus-within:ring-inset hover:rounded-t-md hover:bg-gray-700 focus:outline-hidden"
			>
				<h3 className="text-2xl font-semibold tracking-tight text-gray-200">
					{list.genre}
				</h3>
				<div className="flex items-center justify-center rounded-md bg-gray-700 p-2 group-hover:bg-gray-900">
					<SiYoutube
						fr={12}
						size={26}
						className="text-red-400 group-hover:text-red-600"
					/>
				</div>
			</a>
			<ul className="divide-y divide-gray-700 border-t border-gray-700 text-sm text-gray-400">
				{list.songs.map((song) => (
					<li key={song.title}>
						<a
							href={song.links.youtube}
							target="_blank"
							rel="noreferrer"
							className="group flex justify-between px-4 py-3 transition duration-75 ease-in-out focus-within:ring-2 focus-within:ring-red-600 focus-within:ring-inset hover:bg-gray-700 focus:outline-hidden"
						>
							<div className="flex">
								<div className="flex pr-4">
									<Image
										width={48}
										height={48}
										className="h-12 w-12 flex-none rounded-full bg-gray-800 object-cover"
										src={song.artist.url}
										alt={`${song.artist.name} profile pic`}
									/>
								</div>
								<div className="min-w-0 flex-auto">
									<p className="text-sm leading-6 font-semibold text-white">
										{song.title}
									</p>
									<p className="mt-1 truncate text-xs leading-5 text-gray-400">
										{song.artist.name}
									</p>
								</div>
							</div>
							<div className="flex space-x-4">
								<div className="hidden sm:flex sm:flex-col sm:items-end">
									<p className="text-sm leading-6 text-white">{song.album}</p>
									<p className="mt-1 text-xs leading-5 text-gray-400">
										{song.time}
									</p>
								</div>
								<div className="flex items-center justify-center rounded-md bg-gray-700 p-2 group-hover:bg-gray-900">
									<SiYoutube
										fr={12}
										size={26}
										className="text-red-400 group-hover:text-red-600"
									/>
								</div>
							</div>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
};
