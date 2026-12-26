import NextLink from 'next/link';

interface Props {
	href: string;
	outline?: boolean;
	children: React.ReactNode;
}

const base = `w-full sm:w-auto flex text-center justify-center items-center px-2 md:px-4 py-1.5 text-sm font-medium hover:scale-105 text-gray-200 transition duration-150 ease-in-out border-2 rounded-md whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-offset-2 ring-offset-gray-900 focus:ring-red-600`;
const red = `bg-red-600 border-red-600 hover:bg-red-800 hover:border-red-800`;
const white = `bg-transparent border-white hover:bg-white hover:text-black`;

// Other websites open in a new tab
export const ButtonLink = ({ href, outline, children }: Props) => {
	const className = `${base} ${outline ? white : red}`;
	return href.startsWith(`http`) ? (
		<a href={href} target='_blank' rel='noreferrer' className={className}>
			{children}
		</a>
	) : (
		<NextLink href={href} className={className}>
			{children}
		</NextLink>
	);
};
