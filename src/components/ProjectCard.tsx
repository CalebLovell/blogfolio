import { ButtonLink } from '@components/ButtonLink';
import { TechChips } from '@components/TechChips';
import { ArrowRightIcon, GlobeAltIcon } from '@heroicons/react/outline';
import { Project } from '@utils/projects';
import Image from 'next/image';
import NextLink from 'next/link';

export const ProjectCard = ({ project, flip, priority }: { project: Project; flip: boolean; priority: boolean }) => {
	const { slug, title, summary, cover, tech, action } = project;
	return (
		<article className={`flex flex-col w-full gap-6 p-4 bg-gray-800 rounded-md lg:p-6 lg:gap-8 ${flip ? `lg:flex-row-reverse` : `lg:flex-row`}`}>
			<NextLink
				href={`/portfolio/${slug}`}
				className='block w-full overflow-hidden rounded-md lg:w-3/5 focus:outline-none focus:ring-2 focus:ring-red-600'
			>
				<Image
					className='object-cover object-top w-full h-full transition duration-150 ease-in-out rounded-md aspect-[16/10] hover:scale-105'
					src={cover.src}
					width={cover.width}
					height={cover.height}
					sizes='(min-width: 1024px) 640px, 100vw'
					alt={cover.alt}
					priority={priority}
				/>
			</NextLink>
			<div className='flex flex-col justify-center gap-5 lg:w-2/5'>
				<h2 className='text-3xl font-bold text-gray-200'>{title}</h2>
				<p className='text-base text-gray-200'>{summary}</p>
				<TechChips tech={tech} />
				<div className='flex flex-col gap-4 sm:flex-row'>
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
