import { MdxComponents } from "@components/MdxComponents";
import { getMDXComponent } from "mdx-bundler/client";
import NextImage from "next/image";
import type { Blog } from "pages/blog";
import * as React from "react";

export const BlogArticle = ({ meta, code }: { meta: Blog; code: string }) => {
	// This is a bit weird, but this is how mdx-bundler recommends it.
	const Component = React.useMemo(() => getMDXComponent(code), [code]);

	return (
		<article className="flex w-full flex-col items-center rounded-md px-3 pt-10 lg:mb-20 lg:px-6">
			<header className="mb-4 w-full max-w-3xl space-y-4">
				<h1 className="text-center text-3xl font-extrabold tracking-tight text-gray-200">
					{meta.title}
				</h1>
				<h2 className="text-center text-lg text-gray-400">
					{meta.description}
				</h2>
				<div className="flex w-full flex-col items-center py-4">
					<div className="max-w-2xl overflow-hidden rounded-md text-[0px]">
						<NextImage
							src={`/${meta.image.url.substring(2)}`}
							width={1920}
							height={960}
							sizes="(min-width: 672px) 672px, 100vw"
							priority
							className="aspect-[2/1] object-cover"
							alt={meta.image.alt}
						/>
					</div>
				</div>
			</header>

			<div className="w-full max-w-3xl text-gray-200">
				<Component components={MdxComponents} />
			</div>

			<footer className="flex w-full max-w-3xl flex-row items-center justify-between text-sm">
				<div className="flex">
					<div className="flex flex-shrink-0 items-center justify-center">
						<span className="sr-only">Caleb Lovell</span>
						<NextImage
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
							<time dateTime={meta.updatedAt}>{meta.updatedAt}</time>
						</div>
					</div>
				</div>
				<a
					href={`https://github.com/CalebLovell/blogfolio/blob/main/posts/${meta.slug}.mdx`}
					target="_blank"
					rel="noreferrer"
					className="flex items-center justify-center rounded-md border-2 border-red-600 bg-red-600 px-2 py-1.5 text-center text-sm font-medium text-white ring-offset-gray-900 transition duration-150 ease-in-out hover:border-red-700 hover:bg-red-700 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:outline-none"
				>
					View Source
				</a>
			</footer>
		</article>
	);
};
