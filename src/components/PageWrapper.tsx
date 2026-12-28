import { Footer } from "@components/Footer";
import { Header } from "@components/Header";
import Head from "next/head";
import { useRouter } from "next/router";

import { Sidebar } from "./Sidebar";

const NAME = "Caleb Lovell";

interface Props {
	children: React.ReactNode;
	metadata?: {
		title?: string;
		description?: string;
		image?: string;
	};
}

export const PageWrapper: React.FC<Props> = ({ metadata, children }) => {
	const router = useRouter();

	const defaultMetadata = {
		title: `Caleb Lovell's Blogfolio`,
		description: "Check out my portfolio, read the blog, or send me a message!",
		image: "/og-image.png",
		...metadata,
	};
	const { title, description, image } = defaultMetadata;
	// Without the query, so that search engines see one address for each page
	const pageUrl = `https://www.caleblovell.com${router.asPath.split(/[?#]/)[0]}`;
	const imageUrl = encodeURI(`https://www.caleblovell.com${image}`);

	const tabTitle = title.includes(NAME) ? title : `${title} | ${NAME}`;

	return (
		<>
			<Head>
				<title>{tabTitle}</title>
				<meta name="description" content={description} />
				<meta property="og:title" content={title} />
				<meta property="og:description" content={description} />
				<meta property="og:url" content={pageUrl} />
				<link rel="canonical" href={pageUrl} />
				<meta property="og:site_name" content="Caleb Lovell" />
				<meta property="og:type" content="website" />
				<meta property="og:image" content={imageUrl} />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:site" content="@CalebLovell" />
				<meta name="twitter:title" content={title} />
				<meta name="twitter:image" content={imageUrl} />
				<meta name="twitter:description" content={description} />
				<meta name="twitter:image:alt" content={description} />
			</Head>
			<div className="bg-gray-900">
				<div className="h-1 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500" />
				<div className="mx-auto max-w-6xl">
					<Header />
					<main className="min-h-content flex flex-col">{children}</main>
					<Footer />
				</div>
				<Sidebar />
			</div>
		</>
	);
};
