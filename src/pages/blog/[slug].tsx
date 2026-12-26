import { BlogArticle } from '@components/BlogArticle';
import { ButtonLink } from '@components/ButtonLink';
import { LatestBlogs } from '@components/LatestBlogs';
import { PageWrapper } from '@components/PageWrapper';
import { getAllPostsMeta, getPostBySlug } from '@utils/mdx';
import { projects } from '@utils/projects';
import { getProjectSlug, getRelatedPosts } from '@utils/writing';
import { GetStaticProps } from 'next';
import { Blog } from 'pages/blog';

export const getStaticPaths = () => {
	const posts = getAllPostsMeta();
	const paths = posts.map(({ slug }) => ({ params: { slug } }));

	return {
		paths: paths,
		// Return 404 page if path is not returned by getStaticPaths
		fallback: false,
	};
};

export const getStaticProps: GetStaticProps = async context => {
	const slug = context.params?.slug as string;
	const post = await getPostBySlug(slug);

	return { props: { ...post, projectSlug: getProjectSlug(slug), related: getRelatedPosts(getAllPostsMeta(), slug) } };
};

interface Props {
	meta: Blog;
	code: any;
	projectSlug: string | null;
	related: Blog[];
}

export default function BlogPage({ meta, code, projectSlug, related }: Props) {
	const project = projects.find(x => x.slug === projectSlug);
	const metadata = {
		title: meta.title,
		description: meta.description,
		image: `/${meta.image.url.substring(2)}`,
	};

	return (
		<PageWrapper metadata={metadata}>
			<BlogArticle meta={meta} code={code} />
			<aside className='w-full max-w-3xl px-3 mx-auto my-8 space-y-4 lg:px-0 lg:mt-0'>
				{project && (
					<div className='flex flex-col items-start justify-between gap-4 p-4 bg-gray-800 rounded-md sm:flex-row sm:items-center'>
						<div>
							<p className='text-lg font-medium text-gray-200'>{project.title}</p>
							<p className='text-base text-gray-400'>{project.tagline}</p>
						</div>
						<ButtonLink href={`/portfolio/${project.slug}`}>See Project</ButtonLink>
					</div>
				)}
				<LatestBlogs title='Read Next' blogs={related} />
			</aside>
		</PageWrapper>
	);
}
