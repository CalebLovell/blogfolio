import { SmartLink } from '@components/site/Links';
import { container, PageTitle, SiteLayout } from '@components/site/SiteLayout';
import { getAllPostsMeta } from '@utils/mdx';
import { getYear, groupPosts, WritingGroup } from '@utils/writing';
import Image from 'next/image';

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
	// Counted from the words in the post
	minutes: number;
}

const metadata = {
	title: `Caleb Lovell's Writing`,
	description: `Posts about the projects I've built, places I've lived, and a few useful notes`,
};

export default function Writing({ groups }: { groups: { name: WritingGroup; posts: Blog[] }[] }) {
	return (
		<SiteLayout metadata={metadata}>
			<PageTitle title='Writing' />
			<div className={`${container} pb-16 space-y-14 lg:pb-24 lg:space-y-20`}>
				{groups.map(({ name, posts }) => (
					<section key={name} className='flex flex-col gap-4 lg:flex-row lg:gap-16'>
						<h2 className='text-3xl font-extrabold tracking-tight lg:w-56 lg:text-4xl'>{name}</h2>
						<ul className='flex-1 border-b divide-y border-line divide-line lg:border-t'>
							{posts.map(post => (
								<li key={post.slug}>
									<SmartLink
										href={`/blog/${post.slug}`}
										className='flex items-start justify-between gap-5 py-6 rounded-sm group focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600'
									>
										<div>
											<h3 className='text-xl font-bold leading-snug group-hover:underline underline-offset-4 lg:text-2xl'>{post.title}</h3>
											<p className='mt-1'>{post.description}</p>
											<p className='mt-2 text-base text-muted'>
												{getYear(post.publishedAt)}, {post.minutes} min read
											</p>
										</div>
										{name !== `Notes` && (
											<Image
												src={`/${post.image.url.substring(2)}`}
												alt=''
												width={220}
												height={140}
												sizes='220px'
												className='flex-none object-cover w-24 rounded-md h-[72px] sm:w-[220px] sm:h-[140px]'
											/>
										)}
									</SmartLink>
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
		</SiteLayout>
	);
}

export const getStaticProps = () => ({ props: { groups: groupPosts(getAllPostsMeta()) } });
