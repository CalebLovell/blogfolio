import { BookOpenIcon } from "@heroicons/react/solid";
import type { Blog } from "pages/blog";

export const LatestBlogs = ({ blogs }: { blogs: Blog[] }) => {
	return (
		<div className="w-full">
			<h3 className="my-4 text-2xl font-semibold tracking-tight text-gray-200">
				Latest Blog Posts
			</h3>
			<ul className="w-full divide-y divide-gray-700 rounded-md">
				{blogs.map((blog, index) => (
					<li
						key={blog.slug}
						className={`bg-gray-800 p-4 transition duration-75 ease-in-out focus-within:ring-2 focus-within:ring-red-600 focus-within:ring-inset hover:bg-gray-700 ${
							index === 0
								? "rounded-t-md"
								: index === blogs.length - 1
									? "rounded-b-md"
									: ""
						}`}
					>
						<a
							href={`/blog/${blog.slug}`}
							className="flex flex-row gap-4 focus:outline-none"
						>
							<div className="flex w-full flex-col">
								<p className="mr-3 text-lg font-medium text-gray-200">
									{blog.title}
								</p>
								<p className="space-x-2 text-sm font-semibold text-red-600">
									{blog.tags?.map((x) => (
										<span key={x}>#{x}</span>
									))}
								</p>
								<p className="mr-3 text-base text-gray-400">
									{blog.description}
								</p>
							</div>
							<div className="hidden flex-col items-end justify-between sm:flex">
								<time
									dateTime={blog.publishedAt}
									className="flex flex-shrink-0 items-center text-sm font-semibold whitespace-nowrap text-gray-300"
								>
									{blog.publishedAt}
								</time>
								<p className="flex flex-shrink-0 items-center text-sm font-semibold whitespace-nowrap text-gray-300">
									<BookOpenIcon
										className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-300"
										aria-hidden="true"
									/>
									{blog.readingTime} to read
								</p>
							</div>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
};
