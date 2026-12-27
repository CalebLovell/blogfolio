import { ProjectCard } from '@components/ProjectCard';
import { projects } from '@utils/projects';

export const LatestProjects = () => (
	<div className='w-full'>
		<h3 className='my-4 text-2xl font-semibold tracking-tight text-gray-200'>Latest Projects</h3>
		<div className='space-y-8 md:space-y-12'>
			{projects.map((project, i) => (
				<ProjectCard key={project.slug} project={project} priority={i === 0} short />
			))}
		</div>
	</div>
);
