import NextImage from "next/image";
import NextLink from "next/link";
import type { ComponentProps } from "react";

const PostImage = (props: ComponentProps<typeof NextImage>) => (
	<div className="my-5">
		<NextImage className="rounded-md" {...props} />
	</div>
);

export const MdxComponents = {
	h1: (props: ComponentProps<"h1">) => (
		<h1 className="mt-4 mb-4 text-4xl font-bold" {...props} />
	),
	h2: (props: ComponentProps<"h2">) => (
		<h2 className="mt-4 mb-3 text-2xl font-bold" {...props} />
	),
	h3: (props: ComponentProps<"h3">) => (
		<h3 className="mt-4 mb-5 text-xl font-bold lg:text-2xl" {...props} />
	),
	h4: (props: ComponentProps<"h4">) => (
		<h4 className="mt-6 mb-5 text-lg font-bold lg:text-xl" {...props} />
	),
	p: (props: ComponentProps<"p">) => (
		<p className="mb-5 leading-7 lg:text-lg" {...props} />
	),
	a: ({ href = "", ...props }) => {
		if (href.startsWith("http")) {
			return (
				<a
					className="font-medium text-red-500 transition-colors hover:text-red-700"
					href={href}
					target="_blank"
					rel="noreferrer"
					{...props}
				/>
			);
		}

		return (
			<NextLink
				href={href}
				className="font-medium text-red-500 transition-colors hover:text-red-700"
				{...props}
			/>
		);
	},
	ul: (props: ComponentProps<"ul">) => (
		<ul className="my-4 list-disc pl-4 leading-7 md:pl-10" {...props} />
	),
	ol: (props: ComponentProps<"ol">) => (
		<ol className="my-4 list-decimal pl-4 leading-7 md:pl-10" {...props} />
	),
	li: (props: ComponentProps<"li">) => (
		<li className="relative my-3 pl-2 sm:pl-7 lg:text-lg" {...props} />
	),
	strong: (props: ComponentProps<"strong">) => (
		<strong className="font-semibold" {...props} />
	),
	// Next.js needs a width and height, which every image in a post has
	NextImage: PostImage,
	img: PostImage,
	blockquote: (props: ComponentProps<"blockquote">) => (
		<blockquote
			className="my-4 border-l-4 border-gray-200 bg-gray-800 pl-4 font-medium"
			{...props}
		/>
	),
	del: (props: ComponentProps<"del">) => (
		<del className="line-through" {...props} />
	),
	code: ({ children }: ComponentProps<"code">) => {
		return (
			<code className="rounded-md bg-gray-700 px-1.5 py-0.5 font-mono text-sm font-medium">
				{children}
			</code>
		);
	},
};
