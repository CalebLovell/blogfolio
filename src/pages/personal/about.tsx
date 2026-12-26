import { LatestPages } from '@components/LatestPages';
import { PageWrapper } from '@components/PageWrapper';
import { jobTitle } from '@utils/me';
import Image from 'next/image';
import NextLink from 'next/link';

const metadata = {
	title: `About Caleb Lovell`,
	description: `Who I am and what I'm into`,
	image: `/profile.jpg`,
};

const link = `font-medium text-red-500 transition-colors hover:text-red-700`;

export default function About() {
	return (
		<PageWrapper metadata={metadata}>
			<div className='px-3 my-4 space-y-6 md:px-5'>
				<section className='flex flex-col items-center gap-6 p-4 bg-gray-800 rounded-md sm:flex-row lg:p-8 lg:gap-10'>
					<Image
						src='/profile.jpg'
						alt='Caleb Lovell'
						width={1001}
						height={1335}
						sizes='288px'
						priority
						className='w-56 h-auto rounded-md lg:w-72'
					/>
					<div className='space-y-4 text-base leading-7 text-gray-200 lg:text-lg'>
						<div>
							<h1 className='text-3xl font-extrabold tracking-tight text-gray-200 sm:text-4xl'>About Me</h1>
							<p className='mt-1 text-gray-400'>{jobTitle}</p>
						</div>
						<p>
							As a developer, I love building beautiful, data rich, accessible apps. In my free time, I like to read about geopolitics,
							practice my foreign language skills, and play a lot of beach volleyball!
						</p>
						<p>
							I have a degree in Political Science that I&apos;ve never used in any practical way, unless you count{` `}
							<NextLink href='/portfolio/latamap' className={link}>
								mapping every leader in Latin America since independence
							</NextLink>
							{` `}
							or{` `}
							<NextLink href='/portfolio/steelpoll' className={link}>
								building a site to compare voting systems
							</NextLink>
							. I speak Spanish, Portuguese and Italian, and I&apos;d like to learn Romanian properly someday.
						</p>
					</div>
				</section>
				<LatestPages />
			</div>
		</PageWrapper>
	);
}
