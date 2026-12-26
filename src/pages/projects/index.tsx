import { ProjectBand } from '@components/site/ProjectBand';
import { PageTitle, SiteLayout } from '@components/site/SiteLayout';
import { projects } from '@utils/projects';

const metadata = {
	title: `Caleb Lovell's Projects`,
	description: `Songbook, LataMap and SteelPoll: what they do, and how they were made`,
	image: `/projects/songbook-birds.webp`,
	largeImage: true,
};

export default function Projects() {
	return (
		<SiteLayout metadata={metadata}>
			<PageTitle title='Projects' />
			{projects.map((project, i) => (
				<ProjectBand key={project.slug} project={project} isFirst={i === 0} flip={i % 2 === 1} />
			))}
		</SiteLayout>
	);
}
