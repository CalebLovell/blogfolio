import { BlogArticle } from '@components/BlogArticle';
import { SiteLayout } from '@components/site/SiteLayout';
import { getAllPostsMeta, getPostBySlug } from '@utils/mdx';
import { getNextPost, getProjectSlug } from '@utils/writing';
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

	const next = getNextPost(getAllPostsMeta(), slug);

	return {
		props: { ...post, projectSlug: getProjectSlug(slug), next: next && { slug: next.slug, title: next.title } },
	};
};

interface Props {
	meta: Blog;
	code: any;
	projectSlug: string | null;
	next: { slug: string; title: string } | null;
}

export default function BlogPage({ meta, code, projectSlug, next }: Props) {
	const metadata = {
		title: meta.title,
		description: meta.description,
		image: `/${meta.image.url.substring(2)}`,
		largeImage: true,
	};

	return (
		<SiteLayout metadata={metadata}>
			<BlogArticle meta={meta} code={code} projectSlug={projectSlug} next={next} />
		</SiteLayout>
	);
}
