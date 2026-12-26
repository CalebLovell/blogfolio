import { Footer } from '@components/Footer';
import { Header } from '@components/Header';
import { Metadata, PageMeta } from '@components/PageMeta';

import { Sidebar } from './Sidebar';

interface Props {
	children: React.ReactNode;
	metadata?: Metadata;
}

export const PageWrapper: React.FC<Props> = ({ metadata, children }) => {
	return (
		<>
			<PageMeta metadata={metadata} />
			<div className='bg-gray-900'>
				<div className='h-1 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500' />
				<div className='max-w-6xl mx-auto'>
					<Header />
					<main className='flex flex-col min-h-content'>{children}</main>
					<Footer />
				</div>
				<Sidebar />
			</div>
		</>
	);
};
