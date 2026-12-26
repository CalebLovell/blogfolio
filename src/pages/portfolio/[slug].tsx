import { ButtonLink } from '@components/ButtonLink';
import { DraftNote, showDrafts } from '@components/DraftNote';
import { HeroSection } from '@components/HeroSection';
import { PageWrapper } from '@components/PageWrapper';
import { ProjectDivider } from '@components/ProjectDivider';
import { TechChips } from '@components/TechChips';
import { ThreeWinners } from '@components/ThreeWinners';
import { ArrowRightIcon, GlobeAltIcon } from '@heroicons/react/outline';
import { CodeIcon } from '@heroicons/react/solid';
import { Project, projects } from '@utils/projects';
import { GetStaticProps } from 'next';
import Image from 'next/image';
import NextLink from 'next/link';

export const getStaticPaths = () => ({
	paths: projects.map(({ slug }) => ({ params: { slug } })),
	fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { slug: params?.slug } });

const Story = ({ section }: { section: Project[`why`] }) => {
	if (!section.text && !showDrafts) return null;
	return (
		<section className='flex-1 p-4 space-y-3 bg-gray-800 rounded-md lg:p-6'>
			<h2 className='text-2xl font-semibold tracking-tight text-gray-200'>{section.title}</h2>
			{section.text?.map(x => (
				<p key={x} className='text-base leading-7 text-gray-200'>
					{x}
				</p>
			))}
			{section.draft && <DraftNote>{section.draft}</DraftNote>}
			{section.link && (
				<NextLink href={section.link.href} className='inline-block font-medium text-red-500 transition-colors hover:text-red-700'>
					{section.link.label}
				</NextLink>
			)}
		</section>
	);
};

export default function ProjectPage({ slug }: { slug: string }) {
	const index = projects.findIndex(x => x.slug === slug);
	const { title, tagline, summary, cover, action, codeUrl, tech, facts, why, features, hardPart, next } = projects[index];
	const nextProject = projects[(index + 1) % projects.length];
	const isTall = cover.height > cover.width;

	return (
		<PageWrapper metadata={{ title: `${title} by Caleb Lovell`, description: summary, image: cover.src, largeImage: true }}>
			<HeroSection title={title} subtitle={tagline}>
				<div className='flex flex-col w-full gap-4 mt-4 sm:w-auto sm:flex-row'>
					<ButtonLink href={action.href}>
						{action.label}
						<GlobeAltIcon className='w-5 h-5 ml-2' />
					</ButtonLink>
					<ButtonLink href={codeUrl} outline>
						View Code
						<CodeIcon className='w-5 h-5 ml-2' />
					</ButtonLink>
				</div>
			</HeroSection>

			<div className='px-3 my-4 space-y-6 md:px-5 md:space-y-8'>
				<div className='flex flex-col gap-6 lg:flex-row lg:gap-8'>
					<Image
						src={cover.src}
						alt={cover.alt}
						width={cover.width}
						height={cover.height}
						sizes='(min-width: 1024px) 660px, 100vw'
						priority
						className={`self-start w-full h-auto border border-gray-700 rounded-md ${isTall ? `lg:w-1/2` : `lg:w-3/5`}`}
					/>
					<div className='flex flex-col flex-1 gap-6 lg:gap-8'>
						<section className='p-4 space-y-5 bg-gray-800 rounded-md lg:p-6'>
							<dl className='space-y-3'>
								{facts.map(x => (
									<div key={x.label}>
										<dt className='text-sm font-semibold tracking-tighter text-gray-400'>{x.label}</dt>
										<dd className='text-gray-200'>{x.value}</dd>
									</div>
								))}
							</dl>
							<TechChips tech={tech} />
						</section>
						<Story section={why} />
					</div>
				</div>

				{slug === `steelpoll` && <ThreeWinners />}

				{features.map(({ title: name, text, picture }, i) => (
					<section
						key={name}
						className={`flex flex-col items-center gap-4 p-4 bg-gray-800 rounded-md lg:p-6 lg:gap-8 ${
							i % 2 === 1 ? `lg:flex-row-reverse` : `lg:flex-row`
						}`}
					>
						<div className='w-full lg:w-1/3'>
							<h2 className='text-2xl font-semibold tracking-tight text-gray-200'>{name}</h2>
							<p className='mt-2 text-base leading-7 text-gray-400'>{text}</p>
						</div>
						<div className='flex justify-center w-full lg:w-2/3'>
							<Image
								src={picture.src}
								alt={picture.alt}
								width={picture.width}
								height={picture.height}
								sizes='(min-width: 1024px) 700px, 100vw'
								className={`w-full h-auto rounded-md ${picture.height > picture.width ? `max-w-xs` : ``}`}
							/>
						</div>
					</section>
				))}

				<div className='flex flex-col gap-6 lg:flex-row lg:gap-8'>
					<Story section={hardPart} />
					<Story section={next} />
				</div>

				<ProjectDivider />
				<NextLink
					href={`/portfolio/${nextProject.slug}`}
					className='flex items-center justify-between gap-4 p-4 transition duration-75 ease-in-out bg-gray-800 rounded-md lg:p-6 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-600'
				>
					<span>
						<span className='block text-2xl font-bold text-gray-200'>{nextProject.title}</span>
						<span className='block mt-1 text-gray-400'>{nextProject.tagline}</span>
					</span>
					<ArrowRightIcon className='flex-none w-6 h-6 text-red-400' />
				</NextLink>
			</div>
		</PageWrapper>
	);
}
