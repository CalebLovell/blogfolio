import { ButtonLink, SmartLink, TextLink } from '@components/site/Links';
import { container } from '@components/site/SiteLayout';
import { Project } from '@utils/projects';
import Image from 'next/image';

export const ProjectBand = ({ project, isFirst, flip }: { project: Project; isFirst: boolean; flip: boolean }) => {
	const { slug, title, summary, colors, cover, action } = project;
	// Songbook's paintings have a white background, so its section is white too
	const isPaper = slug === `songbook`;
	const isTall = cover.height > cover.width;

	return (
		<section className={isPaper ? `text-[#1f3d12]` : colors.band}>
			<div
				className={`${container} flex flex-col items-center gap-10 lg:gap-16 ${flip ? `lg:flex-row-reverse` : `lg:flex-row`} ${
					isFirst ? `pb-12 lg:pb-16` : `py-12 lg:py-20`
				}`}
			>
				<div className='w-full lg:flex-1'>
					<h2 className='text-5xl font-extrabold leading-none tracking-tighter lg:text-7xl'>{title}</h2>
					<p className='max-w-xl my-6 text-xl leading-snug lg:text-[22px]'>{summary}</p>
					<div className='flex flex-wrap gap-x-6 gap-y-2'>
						<ButtonLink href={`/projects/${slug}`} className={isPaper ? `bg-[#1f3d12] text-white` : colors.button}>
							See the project
						</ButtonLink>
						<TextLink href={action.href}>{action.label}</TextLink>
					</div>
				</div>
				<SmartLink href={`/projects/${slug}`} className={`block w-full ${isTall ? `max-w-[540px] lg:flex-1` : `lg:flex-[1.4]`}`}>
					<Image
						src={cover.src}
						alt={cover.alt}
						width={cover.width}
						height={cover.height}
						sizes='(min-width: 1024px) 660px, 100vw'
						priority={isFirst}
						className='w-full h-auto rounded-md'
					/>
				</SmartLink>
			</div>
		</section>
	);
};
