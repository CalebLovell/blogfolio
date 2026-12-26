import { SiYoutube } from '@icons-pack/react-simple-icons';
import { MusicListType } from '@utils/music';
import Image from 'next/image';

type Props = {
	list: MusicListType[0];
	headerColor: string;
};

const focus = `focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-blue-600`;

export const MusicList = ({ list, headerColor }: Props) => {
	return (
		<section className='overflow-hidden border rounded-md border-line'>
			<a
				href={list.youtubePlaylistUrl}
				target='_blank'
				rel='noreferrer'
				className={`flex items-center justify-between gap-4 px-5 py-6 group ${headerColor} ${focus}`}
			>
				<h2 className='text-3xl font-extrabold tracking-tight lg:text-4xl'>{list.genre}</h2>
				<span className='flex items-center gap-2 text-base font-bold group-hover:underline underline-offset-4'>
					<SiYoutube size={24} aria-hidden='true' />
					Playlist
				</span>
			</a>
			<ol className='divide-y divide-line'>
				{list.songs.map(song => (
					<li key={song.title}>
						<a href={song.links.youtube} target='_blank' rel='noreferrer' className={`flex items-center gap-4 px-5 py-3 group ${focus}`}>
							<Image width={56} height={56} className='flex-none object-cover rounded-md w-14 h-14' src={song.artist.url} alt='' />
							<span className='flex-1 min-w-0 leading-snug'>
								<span className='block font-bold group-hover:underline underline-offset-4'>{song.title}</span>
								<span className='block text-base text-muted'>
									{song.artist.name}, {song.album}
								</span>
							</span>
							<span className='text-base text-muted'>{song.time}</span>
						</a>
					</li>
				))}
			</ol>
		</section>
	);
};
