import { TextLink } from '@components/site/Links';
import { container, SiteLayout } from '@components/site/SiteLayout';
import { jobTitle } from '@utils/me';
import Image from 'next/image';

const metadata = {
	title: `About Caleb Lovell`,
	description: `Who I am, what I'm into, and where I've been`,
	image: `/profile.jpg`,
};

const link = `font-medium underline underline-offset-4 decoration-2 decoration-[#8aa37b] hover:decoration-current`;

export default function About() {
	return (
		<SiteLayout metadata={metadata}>
			<section className={`${container} flex flex-col gap-8 pt-8 pb-14 lg:flex-row lg:items-center lg:gap-20 lg:pt-14 lg:pb-20`}>
				<Image
					src='/profile.jpg'
					alt='Caleb Lovell'
					width={1001}
					height={1335}
					sizes='(min-width: 1024px) 380px, 260px'
					priority
					className='w-[260px] h-auto rounded-md lg:w-[380px]'
				/>
				<div className='max-w-2xl'>
					<h1 className='text-5xl font-extrabold leading-none tracking-tighter lg:text-7xl'>I&apos;m Caleb, a {jobTitle}</h1>
					<p className='mt-6 text-xl leading-snug lg:text-[22px]'>
						I love building beautiful, data rich, accessible apps. In my free time, I like to read about geopolitics, practice my foreign
						language skills, and play a lot of beach volleyball!
					</p>
					<p className='mt-5'>
						I have a degree in Political Science that I&apos;ve never used in any practical way, unless you count{` `}
						<a href='/projects/latamap' className={link}>
							mapping every leader in Latin America since independence
						</a>
						{` `}
						or{` `}
						<a href='/projects/steelpoll' className={link}>
							building a site to compare voting systems
						</a>
						. I speak Spanish, Portuguese and Italian, and I&apos;d like to learn Romanian properly someday.
					</p>
				</div>
			</section>

			<section id='travel' className='bg-leaf'>
				<div className={`${container} py-14 lg:py-20`}>
					<h2 className='text-3xl font-extrabold tracking-tight lg:text-5xl'>Where I&apos;ve been</h2>
					<p className='max-w-2xl mt-4'>
						The places I have lived and visited around the world. I&apos;ve written about{` `}
						<a href='/blog/bogotá-colombia-as-a-digital-nomad' className={link}>
							Bogotá
						</a>
						,{` `}
						<a href='/blog/translyvania-romania-as-a-digital-nomad' className={link}>
							Cluj-Napoca and Brașov
						</a>
						{` `}
						and{` `}
						<a href='/blog/why-you-should-live-salt-lake-city' className={link}>
							Salt Lake City
						</a>
						.
					</p>
					<iframe
						title='Map of the places Caleb has lived and visited'
						loading='lazy'
						className='w-full mt-8 bg-white rounded-md h-[420px] lg:h-[600px]'
						src='https://www.google.com/maps/d/u/0/embed?mid=167-Kh7ny79B95iTaVltaQkWJMGA9K0zd&ehbc=2E312F'
					/>
				</div>
			</section>

			<section className={`${container} py-14 lg:py-20`}>
				<h2 className='text-3xl font-extrabold tracking-tight lg:text-5xl'>What I listen to</h2>
				<p className='max-w-2xl mt-4'>My ten favorite hip hop songs, and ten more for pop country.</p>
				<TextLink href='/personal/music'>See the lists</TextLink>
			</section>
		</SiteLayout>
	);
}
