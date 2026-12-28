import "../styles/globals.css";

import { ToastContainer } from "@components/ToastContainer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { AppProps } from "next/app";
import Script from "next/script";

const queryClient = new QueryClient();

function MyApp({ Component, pageProps }: AppProps) {
	return (
		<QueryClientProvider client={queryClient}>
			<Component {...pageProps} />
			<ToastContainer />
			{process.env.NEXT_PUBLIC_VERCEL_ENV === "production" && (
				<>
					<Script
						src="https://plausible.io/js/script.js"
						data-domain="caleblovell.com"
					/>
					<SpeedInsights />
				</>
			)}
		</QueryClientProvider>
	);
}

export default MyApp;
