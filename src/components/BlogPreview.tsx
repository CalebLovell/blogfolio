import Image from "next/image";
import type { Blog } from "pages/blog";

export const BlogPreview = ({
	post,
	isFirst,
}: {
	post: Blog;
	isFirst: boolean;
}) => {
	return (
		<a
			className="rounded-md transition duration-150 ease-in-out hover:scale-105 focus:ring-2 focus:ring-red-600 focus:ring-offset-4 focus:ring-offset-gray-800 focus:outline-none"
			href={`/blog/${post.slug}`}
		>
			<article className="flex h-full flex-col overflow-hidden rounded-md">
				<div className="w-full overflow-hidden">
					<Image
						priority={isFirst}
						src={`/${post.image.url.substring(2)}`}
						width={360}
						height={220}
						sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
						className="aspect-[18/11] w-full object-cover"
						alt={post.image.alt}
					/>
				</div>
				<div className="flex h-full flex-1 flex-col justify-between bg-gray-800 p-4">
					<section className="flex-1">
						<p className="space-x-2 text-sm font-medium text-red-400">
							{post.tags?.map((x) => (
								<span key={x}>#{x}</span>
							))}
						</p>
						<div className="mt-2 block">
							<h2 className="text-xl font-semibold text-gray-200">
								{post.title}
							</h2>
							<p className="mt-3 text-base text-gray-400">{post.description}</p>
						</div>
					</section>
					<footer className="mt-6 flex items-center">
						<div className="flex flex-shrink-0 items-center justify-center">
							<span className="sr-only">Caleb Lovell</span>
							<Image
								className="h-10 w-10 rounded-full object-cover"
								height={40}
								width={40}
								src="/profile.jpg"
								alt="profile"
							/>
						</div>
						<div className="ml-3">
							<p className="text-sm font-medium text-gray-400">Caleb Lovell</p>
							<div className="flex space-x-1 text-sm text-gray-400">
								<time dateTime={post.publishedAt}>{post.publishedAt}</time>
								<span aria-hidden="true">&middot;</span>
								<span>{post.readingTime} to read</span>
							</div>
						</div>
					</footer>
				</div>
			</article>
		</a>
	);
};
