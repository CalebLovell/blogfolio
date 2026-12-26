import { MdxComponents } from '@components/MdxComponents';
import { SmartLink } from '@components/site/Links';
import { projects } from '@utils/projects';
import { getMDXComponent } from 'mdx-bundler/client';
import NextImage from 'next/image';
import { Blog } from 'pages/blog';
import * as React from 'react';

interface Props {
	meta: Blog;
	code: any;
	projectSlug: string | null;
	next: { slug: string; title: string } | null;
}

const nextLink = `block px-6 py-5 rounded-md group focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-blue-600`;
const nextTitle = `block text-2xl font-extrabold leading-snug tracking-tight group-hover:underline underline-offset-4`;

export const BlogArticle = ({ meta, code, projectSlug, next }: Props) => {
	// This is a bit weird, but this is how mdx-bundler recommends it.
	const Component = React.useMemo(() => getMDXComponent(code), [code]);
	const project = projects.find(x => x.slug === projectSlug);

	return (
		<article className='w-full max-w-3xl px-5 pt-8 pb-16 mx-auto sm:px-8 lg:pt-14 lg:pb-24'>
			<header>
				<h1 className='text-4xl font-extrabold leading-[1.05] tracking-tight lg:text-6xl'>{meta.title}</h1>
				<p className='mt-4 text-xl leading-snug lg:text-[22px]'>{meta.description}</p>
				<p className='mt-3 text-base text-muted'>
					<time>{meta.publishedAt}</time>
					{meta.updatedAt !== meta.publishedAt && <>, updated {meta.updatedAt}</>}, {meta.minutes} min read
				</p>
				<NextImage
					src={`/${meta.image.url.substring(2)}`}
					width={1920}
					height={960}
					sizes='(min-width: 768px) 704px, 100vw'
					priority
					className='object-cover w-full h-auto my-8 rounded-md aspect-[2/1]'
					alt={meta.image.alt}
				/>
			</header>

			<Component components={MdxComponents} />

			<footer className='grid gap-4 mt-14'>
				{project && (
					<SmartLink href={`/projects/${project.slug}`} className={`${nextLink} ${project.colors.band}`}>
						<span className='text-base'>The project</span>
						<span className={nextTitle}>{project.title}</span>
					</SmartLink>
				)}
				{next && (
					<SmartLink href={`/blog/${next.slug}`} className={`${nextLink} bg-leaf`}>
						<span className='text-base'>Read next</span>
						<span className={nextTitle}>{next.title}</span>
					</SmartLink>
				)}
			</footer>
		</article>
	);
};
