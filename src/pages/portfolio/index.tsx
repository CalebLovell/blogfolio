import { HeroSection } from '@components/HeroSection';
import { PageWrapper } from '@components/PageWrapper';
import { ProjectCard } from '@components/ProjectCard';
import { projects } from '@utils/projects';

const metadata = {
	title: `Caleb Lovell's Projects Portfolio`,
	description: `Check out some of the websites I've built`,
	image: projects[0].cover.src,
	largeImage: true,
};

export default function Portfolio() {
	return (
		<PageWrapper metadata={metadata}>
			<HeroSection title='Portfolio' subtitle="A list of projects I've built" />
			<section className='px-3 my-4 space-y-6 md:px-5 md:space-y-8'>
				{projects.map((project, i) => (
					<ProjectCard key={project.slug} project={project} flip={i % 2 === 1} priority={i === 0} />
				))}
			</section>
		</PageWrapper>
	);
}
