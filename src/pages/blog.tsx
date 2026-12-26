import { BlogPreview } from '@components/BlogPreview';
import { HeroSection } from '@components/HeroSection';
import { PageWrapper } from '@components/PageWrapper';
import { getAllPostsMeta } from '@utils/mdx';
import { groupPosts, WritingGroup } from '@utils/writing';

export interface Blog {
	index: number;
	title: string;
	description: string;
	slug: string;
	tags: string[];
	image: { url: string; alt: string };
	publishedAt: string;
	updatedAt: string;
	readingTime: string;
}

const metadata = {
	title: `Caleb Lovell's Blog`,
	description: `Posts about tech, travel, languages, books, etc.`,
};

export default function Blog({ groups }: { groups: { name: WritingGroup; posts: Blog[] }[] }) {
	return (
		<PageWrapper metadata={metadata}>
			<HeroSection title='Blog' subtitle='All my articles on tech, languages, travel, etc' />
			{groups.map(({ name, posts }) => (
				<section key={name} className='mx-3 mb-6 md:mx-5'>
					<h2 className='my-4 text-2xl font-semibold tracking-tight text-gray-200'>{name}</h2>
					<div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
						{posts.map(post => (
							<BlogPreview key={post.title} post={post} />
						))}
					</div>
				</section>
			))}
		</PageWrapper>
	);
}

export const getStaticProps = () => ({ props: { groups: groupPosts(getAllPostsMeta()) } });
