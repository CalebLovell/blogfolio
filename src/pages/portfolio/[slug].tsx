import { ButtonLink } from '@components/ButtonLink';
import { DraftNote, showDrafts } from '@components/DraftNote';
import { HeroSection } from '@components/HeroSection';
import { PageWrapper } from '@components/PageWrapper';
import { ProjectDivider } from '@components/ProjectDivider';
import { TechLine } from '@components/TechLine';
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
		<section className='p-4 space-y-3 bg-gray-800 rounded-md lg:p-6'>
			<h2 className='text-2xl font-semibold tracking-tight text-gray-200'>{section.title}</h2>
			{section.text?.map(x => (
				<p key={x} className='max-w-3xl text-base leading-7 text-gray-200'>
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
	const { title, tagline, summary, screenshot, action, codeUrl, tech, facts, why, features, hardPart, next } = projects[index];
	const nextProject = projects[(index + 1) % projects.length];

	return (
		<PageWrapper metadata={{ title: `${title} by Caleb Lovell`, description: summary, image: screenshot.src, largeImage: true }}>
			<HeroSection title={title} subtitle={tagline}>
				<div className='flex w-full gap-4 mt-4 sm:w-auto'>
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

			<div className='px-3 my-4 space-y-8 md:px-5 md:space-y-12'>
				<section className='overflow-hidden bg-gray-800 border border-gray-700 rounded-md'>
					<Image
						src={screenshot.src}
						alt={screenshot.alt}
						width={screenshot.width}
						height={screenshot.height}
						sizes='(min-width: 1152px) 1112px, 100vw'
						quality={90}
						priority
						className='w-full h-auto border-b border-gray-700'
					/>
					<div className='p-4 space-y-4 lg:p-6'>
						<p className='max-w-3xl text-base leading-7 text-gray-200'>{summary}</p>
						<dl className='flex flex-wrap text-sm gap-x-8 gap-y-3'>
							{facts.map(x => (
								<div key={x.label}>
									<dt className='text-gray-400'>{x.label}</dt>
									<dd className='text-gray-200'>{x.value}</dd>
								</div>
							))}
						</dl>
						<TechLine tech={tech} />
					</div>
				</section>

				<Story section={why} />

				{slug === `steelpoll` && <ThreeWinners />}

				{features.map(({ title: name, text, pictures }) => (
					<section key={name} className='overflow-hidden bg-gray-800 border border-gray-700 rounded-md'>
						<div className='p-4 space-y-2 lg:p-6'>
							<h2 className='text-2xl font-semibold tracking-tight text-gray-200'>{name}</h2>
							<p className='max-w-3xl text-base leading-7 text-gray-400'>{text}</p>
						</div>
						{/* Pictures narrower than the page keep their own size, so that they stay sharp */}
						<div className='flex flex-wrap justify-center gap-6 bg-gray-900 border-t border-gray-700'>
							{pictures.map(picture => (
								<Image
									key={picture.src}
									src={picture.src}
									alt={picture.alt}
									width={picture.width}
									height={picture.height}
									sizes={pictures.length > 1 ? `400px` : `(min-width: 1152px) 1112px, 100vw`}
									quality={90}
									className={`h-auto max-w-full ${pictures.length > 1 ? `w-[400px] my-6` : ``}`}
								/>
							))}
						</div>
					</section>
				))}

				<Story section={hardPart} />
				<Story section={next} />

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
