import '../styles/globals.css';

import { ToastContainer } from '@components/ToastContainer';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { AppProps } from 'next/app';

const queryClient = new QueryClient();

function MyApp({ Component, pageProps }: AppProps) {
	return (
		<QueryClientProvider client={queryClient}>
			<Component {...pageProps} />
			<ToastContainer />
		</QueryClientProvider>
	);
}

export default MyApp;
