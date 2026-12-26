import { MusicList } from '@components/MusicList';
import { container, PageTitle, SiteLayout } from '@components/site/SiteLayout';
import { music } from '@utils/music';
import { Lottie } from 'lottie-react';

import beat from '../../../public/lottie/beat.json';

const metadata = {
	title: `Music Corner`,
	description: `Top 10 lists for my favorite music genres`,
};

// One for each genre, in the order of utils/music.ts
const headerColors = [`bg-[#3b1c6b] text-white`, `bg-[#f5c542] text-ink`];

export default function Music() {
	return (
		<SiteLayout metadata={metadata}>
			<PageTitle title='Music Corner'>
				<p>A few top ten lists for my favorite music genres</p>
				<Lottie src={beat} autoplay loop className='h-10 mt-6 w-fit' />
			</PageTitle>
			<div className={`${container} grid items-start gap-10 pb-16 lg:grid-cols-2 lg:pb-24`}>
				{music.map((list, i) => (
					<MusicList key={list.genre} list={list} headerColor={headerColors[i % headerColors.length]} />
				))}
			</div>
		</SiteLayout>
	);
}
