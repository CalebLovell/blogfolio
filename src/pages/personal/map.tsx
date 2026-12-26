import { BlogPreview } from '@components/BlogPreview';
import { HeroSection } from '@components/HeroSection';
import { PageWrapper } from '@components/PageWrapper';
import { getAllPostsMeta } from '@utils/mdx';
import { groupPosts } from '@utils/writing';
import { Blog } from 'pages/blog';

const metadata = {
	title: `Travel Map`,
	description: `View some of the places I have lived and visited around the world.`,
};

export default function Map({ posts }: { posts: Blog[] }) {
	return (
		<PageWrapper metadata={metadata}>
			<HeroSection title='Travel Map' subtitle='Map of the places I have lived and visited around the world' />
			<div className='px-3 my-4 md:px-5'>
				<iframe
					title='Caleb Travel Map'
					className='w-full rounded-md h-[70vh] md:h-[80vh] min-h-[400px]'
					src='https://www.google.com/maps/d/u/0/embed?mid=167-Kh7ny79B95iTaVltaQkWJMGA9K0zd&ehbc=2E312F'
				></iframe>
				<h2 className='mt-8 mb-4 text-2xl font-semibold tracking-tight text-gray-200'>Places I&apos;ve Written About</h2>
				<section className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
					{posts.map(post => (
						<BlogPreview key={post.title} post={post} />
					))}
				</section>
			</div>
		</PageWrapper>
	);
}

export const getStaticProps = () => ({
	props: { posts: groupPosts(getAllPostsMeta()).find(x => x.name === `Places`)?.posts ?? [] },
});
