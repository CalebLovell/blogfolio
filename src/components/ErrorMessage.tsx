import { PageWrapper } from "@components/PageWrapper";
import NextLink from "next/link";

type Props = {
	code: number;
	title: string;
	message: string;
};

export const ErrorMessage = ({ code, title, message }: Props) => {
	return (
		<PageWrapper metadata={{ title: `Error ${code}`, description: message }}>
			<div className="min-h-content flex flex-col items-center justify-center space-y-3 px-3 text-center">
				<p className="text-sm font-semibold tracking-wide text-red-500 uppercase">
					{code} error
				</p>
				<h1 className="text-4xl font-extrabold text-gray-200 sm:text-5xl">
					{title}
				</h1>
				<p className="text-base text-gray-400">{message}</p>
				<NextLink
					href="/"
					className="rounded-md p-2 text-base font-medium text-red-500 hover:text-red-400 focus:ring-2 focus:ring-red-600 focus:outline-hidden"
				>
					Go home<span aria-hidden="true"> &rarr;</span>
				</NextLink>
			</div>
		</PageWrapper>
	);
};
