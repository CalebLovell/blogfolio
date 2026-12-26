import { Metadata, PageMeta } from '@components/PageMeta';
import { ButtonLink, SmartLink } from '@components/site/Links';
import { Schibsted_Grotesk } from 'next/font/google';
import { useRouter } from 'next/router';

// Next.js only accepts plain quotes here
// eslint-disable-next-line quotes
const font = Schibsted_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--font-site', display: 'swap' });

export const container = `w-full max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-16`;

const menu = [
	{ title: `Projects`, href: `/projects` },
	{ title: `Writing`, href: `/blog` },
	{ title: `About`, href: `/about` },
	{ title: `Contact`, href: `/contact` },
];

const elsewhere = [
	{ title: `GitHub`, href: `https://github.com/CalebLovell` },
	{ title: `LinkedIn`, href: `https://www.linkedin.com/in/caleblovell/` },
	{ title: `Twitter`, href: `https://twitter.com/CalebLovell` },
	{ title: `Music`, href: `/personal/music` },
	{ title: `This site's code`, href: `https://github.com/CalebLovell/blogfolio` },
];

const navLink = `inline-flex items-center min-h-[44px] rounded-sm underline-offset-4 hover:underline focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600`;

interface Props {
	children: React.ReactNode;
	metadata?: Metadata;
}

// The redesign. The home page still uses PageWrapper
export const SiteLayout = ({ metadata, children }: Props) => {
	const { asPath } = useRouter();
	const isCurrent = (href: string) => asPath.split(/[?#]/)[0].split(`/`)[1] === href.slice(1);

	return (
		<div className={`${font.variable} font-site flex flex-col min-h-screen bg-white text-ink text-lg leading-relaxed`}>
			<PageMeta metadata={metadata} />
			<header className={`${container} flex flex-wrap items-center justify-between py-4 gap-x-8`}>
				<SmartLink href='/' className={`${navLink} text-xl font-extrabold`}>
					Caleb Lovell
				</SmartLink>
				<nav aria-label='Main' className='flex flex-wrap gap-x-5 sm:gap-x-7'>
					{menu.map(x => (
						<SmartLink key={x.href} href={x.href} className={`${navLink} font-medium ${isCurrent(x.href) ? `underline decoration-2` : ``}`}>
							{x.title}
						</SmartLink>
					))}
				</nav>
			</header>
			<main className='flex-1'>{children}</main>
			<footer className='text-white bg-ink'>
				<div className={`${container} flex flex-wrap items-end justify-between gap-8 py-12 lg:py-16`}>
					{!isCurrent(`/contact`) && (
						<div>
							<h2 className='mb-5 text-3xl font-extrabold tracking-tight lg:text-5xl'>Say hi, or work with me</h2>
							<ButtonLink href='/contact' className='bg-white text-ink'>
								Send me a message
							</ButtonLink>
						</div>
					)}
					<nav aria-label='Elsewhere' className='flex flex-wrap gap-x-7'>
						{elsewhere.map(x => (
							<SmartLink key={x.href} href={x.href} className={`${navLink} font-medium`}>
								{x.title}
							</SmartLink>
						))}
					</nav>
				</div>
			</footer>
		</div>
	);
};

export const PageTitle = ({ title, children }: { title: string; children?: React.ReactNode }) => (
	<div className={`${container} pt-8 pb-10 lg:pt-14 lg:pb-14`}>
		<h1 className='text-5xl font-extrabold leading-none tracking-tighter lg:text-7xl'>{title}</h1>
		{children && <div className='max-w-2xl mt-5 text-xl leading-snug lg:text-[22px]'>{children}</div>}
	</div>
);
