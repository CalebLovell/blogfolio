import Image from "next/image";
import type { ProjectSummary } from "pages/portfolio";

export const LatestProjects = ({
	projects,
}: {
	projects: ProjectSummary[];
}) => {
	return (
		<div className="w-full">
			<h3 className="my-4 text-2xl font-semibold tracking-tight text-gray-200">
				Latest Projects
			</h3>
			<ul className="mx-auto grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
				{projects.map((project, i) => (
					<ProjectPreview
						key={project.title}
						project={project}
						isFirst={i === 0}
					/>
				))}
			</ul>
		</div>
	);
};

const ProjectPreview = ({
	project,
	isFirst,
}: {
	project: ProjectSummary;
	isFirst: boolean;
}) => {
	return (
		<li className="flex flex-col justify-start rounded-md bg-gray-800 p-4 transition duration-75 ease-in-out focus-within:ring-2 focus-within:ring-red-600 focus-within:ring-inset hover:bg-gray-700">
			<a
				href={project.websiteUrl}
				target="_blank"
				rel="noopener noreferrer"
				className="flex flex-col gap-4 focus:outline-hidden"
			>
				<p className="text-lg font-medium text-gray-200">{project.title}</p>
				<Image
					priority={isFirst}
					alt={project.image.alt}
					src={project.image.url}
					width={project.image.width}
					height={project.image.height}
					sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
				/>
				<p className="text-sm text-gray-400">{project.description}</p>
			</a>
		</li>
	);
};
