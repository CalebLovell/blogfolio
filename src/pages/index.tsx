import { ButtonLink } from '@components/ButtonLink';
import { HeroSection } from '@components/HeroSection';
import { LatestBlogs } from '@components/LatestBlogs';
import { LatestPages } from '@components/LatestPages';
import { LatestProjects } from '@components/LatestProjects';
import { PageWrapper } from '@components/PageWrapper';
import { ProfileCard } from '@components/ProfileCard';
import { getAllPostsMeta } from '@utils/mdx';
import { isListed } from '@utils/writing';
import { Blog } from 'pages/blog';

export default function Home({ blogs }: { blogs: Blog[] }) {
	return (
		<PageWrapper>
			<div className='px-3 md:px-5'>
				<div className='flex justify-center'>
					<ProfileCard />
				</div>
				<HeroSection
					title="Hey there! I'm Caleb Lovell"
					subtitle='As a developer, I love building beautiful, data rich, accessible apps. In my free time, I like to read about geopolitics, practice my foreign language skills, and play a lot of beach volleyball!'
				>
					<div className='flex w-full gap-4 mt-4 sm:w-auto'>
						<ButtonLink href='/contact'>Work With Me</ButtonLink>
						<ButtonLink href='/personal/about' outline>
							About Me
						</ButtonLink>
					</div>
				</HeroSection>
				<section className='flex flex-col items-center space-y-6'>
					<LatestProjects />
					<LatestBlogs blogs={blogs} />
					<ButtonLink href='/blog' outline>
						See All Posts
					</ButtonLink>
					<LatestPages without='/portfolio' />
				</section>
			</div>
		</PageWrapper>
	);
}

export const getStaticProps = () => {
	const blogs = getAllPostsMeta()
		.filter(isListed)
		.sort((a, b) => b.index - a.index);
	return { props: { blogs: blogs.slice(0, 5) } };
};
