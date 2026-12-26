import { ButtonLink, TextLink } from '@components/site/Links';
import { PageTitle, SiteLayout } from '@components/site/SiteLayout';

const metadata = {
	title: `Page not found`,
	description: `This page could not be found!`,
};

export default function NotFound() {
	return (
		<SiteLayout metadata={metadata}>
			<PageTitle title='Page not found'>
				<p className='mb-6'>Sorry, there&apos;s nothing at this address.</p>
				<div className='flex flex-wrap text-lg gap-x-6 gap-y-2'>
					<ButtonLink href='/projects'>See my projects</ButtonLink>
					<TextLink href='/'>Go to the home page</TextLink>
				</div>
			</PageTitle>
		</SiteLayout>
	);
}
