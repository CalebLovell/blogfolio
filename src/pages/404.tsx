import { ButtonLink } from '@components/ButtonLink';
import { PageWrapper } from '@components/PageWrapper';

const metadata = {
	title: `Error 404`,
	description: `This page could not be found!`,
};

const Custom404 = () => {
	return (
		<PageWrapper metadata={metadata}>
			<div className='flex flex-col items-center justify-center space-y-3 text-center min-h-content px-3'>
				<p className='text-sm font-semibold tracking-wide text-red-600 uppercase'>404 error</p>
				<h1 className='text-4xl font-extrabold text-gray-200 sm:text-5xl'>Page not found.</h1>
				<p className='text-base text-gray-400'>Sorry, we couldn’t find the page you’re looking for.</p>
				<div className='flex flex-col w-full gap-4 pt-4 sm:w-auto sm:flex-row'>
					<ButtonLink href='/'>Go Home</ButtonLink>
					<ButtonLink href='/portfolio' outline>
						See My Projects
					</ButtonLink>
				</div>
			</div>
		</PageWrapper>
	);
};

export default Custom404;
