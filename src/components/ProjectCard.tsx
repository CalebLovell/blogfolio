import { ButtonLink } from '@components/ButtonLink';
import { TechLine } from '@components/TechLine';
import { ArrowRightIcon, GlobeAltIcon } from '@heroicons/react/outline';
import { Project } from '@utils/projects';
import Image from 'next/image';
import NextLink from 'next/link';

interface Props {
	project: Project;
	priority: boolean;
	// For the home page, which leaves the details to the portfolio
	short?: boolean;
}

export const ProjectCard = ({ project, priority, short }: Props) => {
	const { slug, title, tagline, summary, screenshot, tech, action } = project;
	return (
		<article className='overflow-hidden bg-gray-800 border border-gray-700 rounded-md'>
			<NextLink
				href={`/portfolio/${slug}`}
				className='block border-b border-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-600'
			>
				<Image
					className='w-full h-auto'
					src={screenshot.src}
					width={screenshot.width}
					height={screenshot.height}
					sizes='(min-width: 1152px) 1112px, 100vw'
					quality={90}
					alt={screenshot.alt}
					priority={priority}
				/>
			</NextLink>
			<div className='p-4 space-y-4 lg:p-6'>
				<h2 className='text-3xl font-bold text-gray-200'>{title}</h2>
				<p className='max-w-3xl text-base text-gray-200'>{short ? tagline : summary}</p>
				{!short && <TechLine tech={tech} />}
				<div className='flex gap-4 pt-2'>
					<ButtonLink href={`/portfolio/${slug}`}>
						See Project
						<ArrowRightIcon className='w-5 h-5 ml-2' />
					</ButtonLink>
					<ButtonLink href={action.href} outline>
						{action.label}
						<GlobeAltIcon className='w-5 h-5 ml-2' />
					</ButtonLink>
				</div>
			</div>
		</article>
	);
};
