import { CodeBracketIcon } from "@heroicons/react/20/solid";
import { GlobeAltIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import type { Project } from "pages/portfolio";

export const ProjectCard = ({
	project,
	isFirst,
}: {
	project: Project;
	isFirst: boolean;
}) => {
	return (
		<article className="flex w-full flex-col gap-4 rounded-md bg-gray-800 p-4">
			<h2 className="text-3xl font-bold text-gray-200">{project.title}</h2>
			<p className="text-sm font-normal text-gray-200 lg:text-base">
				{project.description}
			</p>
			<div>
				<p className="text-sm font-semibold tracking-tighter text-gray-400">
					Major Technologies Used:
				</p>
				<div className="mt-2 flex flex-wrap gap-2">
					{project.tech.map((x) => (
						<div
							key={x.title}
							className="flex items-center rounded-md bg-gray-900 px-3 py-1 transition duration-75 ease-in-out hover:scale-90 hover:bg-gray-700"
						>
							<p className="text-gray-200 lg:text-lg">{x.title}</p>
							<div className="ml-2 text-red-400">{x.icon}</div>
						</div>
					))}
				</div>
			</div>
			<div className="overflow-hidden">
				<Image
					priority={isFirst}
					className="rounded-md"
					src={project.image.url}
					width={project.image.width}
					height={project.image.height}
					sizes="(min-width: 896px) 832px, 100vw"
					alt={project.image.alt}
				/>
			</div>
			<div className="flex justify-end gap-4">
				<a
					className="flex w-full items-center justify-center rounded-md border-2 border-red-600 bg-red-600 px-2 py-1.5 text-center text-sm font-medium text-white ring-offset-gray-900 transition duration-150 ease-in-out hover:scale-105 hover:border-red-800 hover:bg-red-800 focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:outline-hidden sm:w-auto md:px-4 lg:text-sm"
					href={project.websiteUrl}
					target="_blank"
					rel="noreferrer"
				>
					Visit Website
					<GlobeAltIcon strokeWidth={2} className="ml-2 h-5 w-5" />
				</a>
				<a
					className="flex w-full items-center justify-center rounded-md border-2 border-white bg-transparent px-2 py-1.5 text-center text-sm font-medium text-gray-200 ring-offset-gray-900 transition duration-150 ease-in-out hover:scale-105 hover:bg-white hover:text-black focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:outline-hidden sm:w-auto md:px-4 lg:text-sm"
					href={project.githubUrl}
					target="_blank"
					rel="noreferrer"
				>
					View Code
					<CodeBracketIcon className="ml-2 h-5 w-5" />
				</a>
			</div>
		</article>
	);
};
