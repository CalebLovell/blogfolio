import { HeroSection } from '@components/HeroSection';
import { MusicList } from '@components/MusicList';
import { PageWrapper } from '@components/PageWrapper';
import { music } from '@utils/music';
import { Lottie } from 'lottie-react';

import beat from '../../../public/lottie/beat.json';

const metadata = {
	title: `Music Corner`,
	description: `Top 10 lists for my favorite music genres`,
};

export default function Music() {
	return (
		<PageWrapper metadata={metadata}>
			<HeroSection title='Music Corner' subtitle='A few top ten lists for my favorite music genres' />
			<Lottie src={beat} autoplay loop className='h-10 my-2' />
			<section className='grid items-start gap-5 px-3 my-4 md:px-5 lg:grid-cols-2'>
				{music.map(list => (
					<MusicList key={list.genre} list={list} />
				))}
			</section>
		</PageWrapper>
	);
}
