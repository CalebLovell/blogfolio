import { DraftNote, showDrafts } from '@components/site/DraftNote';
import { ButtonLink, SmartLink, TextLink } from '@components/site/Links';
import { container, SiteLayout } from '@components/site/SiteLayout';
import { ThreeWinners } from '@components/site/ThreeWinners';
import { Project, projects } from '@utils/projects';
import { GetStaticProps } from 'next';
import Image from 'next/image';

export const getStaticPaths = () => ({
	paths: projects.map(({ slug }) => ({ params: { slug } })),
	fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({ props: { slug: params?.slug } });

const Story = ({ section }: { section: Project[`why`] }) => {
	if (!section.text && !showDrafts) return null;
	return (
		<div className='flex-1'>
			<h2 className='mb-4 text-3xl font-extrabold leading-tight tracking-tight lg:text-4xl'>{section.title}</h2>
			{section.text?.map(x => (
				<p key={x} className='max-w-xl mb-4'>
					{x}
				</p>
			))}
			{section.draft && <DraftNote>{section.draft}</DraftNote>}
			{section.link && <TextLink href={section.link.href}>{section.link.label}</TextLink>}
		</div>
	);
};

export default function ProjectPage({ slug }: { slug: string }) {
	const index = projects.findIndex(x => x.slug === slug);
	const project = projects[index];
	const next = projects[(index + 1) % projects.length];
	const { title, tagline, summary, colors, cover, action, codeUrl, features, hardPart } = project;
	const isTall = cover.height > cover.width;

	return (
		<SiteLayout metadata={{ title: `${title} by Caleb Lovell`, description: summary, image: cover.src, largeImage: true }}>
			<section className={colors.band}>
				<div className={`${container} flex flex-col gap-10 py-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:py-20`}>
					<div>
						<h1 className='text-6xl font-extrabold leading-none tracking-tighter sm:text-7xl lg:text-[112px] lg:leading-[0.95]'>{title}</h1>
						<p className='max-w-xl my-6 text-xl leading-snug lg:text-[22px]'>{tagline}</p>
						<div className='flex flex-wrap gap-x-6 gap-y-2'>
							<ButtonLink href={action.href} className={colors.button}>
								{action.label}
							</ButtonLink>
							<TextLink href={codeUrl}>View the code</TextLink>
						</div>
					</div>
					<dl className='w-full space-y-2 text-base lg:max-w-sm'>
						{project.facts
							.filter(x => x.value || showDrafts)
							.map(x => (
								<div key={x.label} className='grid grid-cols-[8.5rem_1fr] gap-3'>
									<dt className='font-bold'>{x.label}</dt>
									<dd>{x.value ?? <DraftNote>{x.draft}</DraftNote>}</dd>
								</div>
							))}
					</dl>
				</div>
			</section>

			<section className={`${container} flex flex-col items-center gap-10 py-12 lg:flex-row lg:gap-16 lg:py-16`}>
				<Image
					src={cover.src}
					alt={cover.alt}
					width={cover.width}
					height={cover.height}
					sizes='(min-width: 1024px) 700px, 100vw'
					priority
					className={`w-full h-auto rounded-md lg:w-auto lg:min-w-0 ${isTall ? `max-w-[520px] lg:flex-1` : `lg:flex-[1.7]`}`}
				/>
				<Story section={project.why} />
			</section>

			{slug === `steelpoll` && <ThreeWinners />}

			{features.length > 0 && (
				<section className={colors.pale}>
					<div className={`${container} py-14 space-y-14 lg:py-20 lg:space-y-20`}>
						{features.map(({ title: name, text, picture }, i) => (
							<div key={name} className={`flex flex-col items-center gap-6 lg:gap-14 ${i % 2 === 1 ? `lg:flex-row-reverse` : `lg:flex-row`}`}>
								<div className='w-full lg:flex-1'>
									<h2 className='mb-3 text-3xl font-extrabold leading-tight tracking-tight lg:text-4xl'>{name}</h2>
									<p className='max-w-xl'>{text}</p>
								</div>
								<Image
									src={picture.src}
									alt={picture.alt}
									width={picture.width}
									height={picture.height}
									sizes='(min-width: 1024px) 700px, 100vw'
									className={`w-full h-auto border rounded-md border-line lg:min-w-0 ${
										picture.height > picture.width ? `max-w-[380px]` : `lg:w-auto lg:flex-[1.8]`
									}`}
								/>
							</div>
						))}
					</div>
				</section>
			)}

			{(hardPart.text || project.next.text || showDrafts) && (
				<section className={`${container} flex flex-col gap-10 py-14 lg:flex-row lg:gap-16 lg:py-20`}>
					<Story section={hardPart} />
					<Story section={project.next} />
				</section>
			)}

			<SmartLink
				href={`/projects/${next.slug}`}
				className={`block group focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-blue-600 ${next.colors.band}`}
			>
				<span className={`${container} flex flex-wrap items-baseline gap-x-6 py-10`}>
					<span>Next project</span>
					<span className='text-5xl font-extrabold tracking-tighter group-hover:underline underline-offset-8 lg:text-6xl'>{next.title}</span>
				</span>
			</SmartLink>
		</SiteLayout>
	);
}
