import NextLink from 'next/link';

interface Props {
	href: string;
	className?: string;
	children: React.ReactNode;
}

const focus = `focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-blue-600`;

// Other websites open in a new tab
export const SmartLink = ({ href, ...props }: Props) =>
	href.startsWith(`http`) ? <a href={href} target='_blank' rel='noreferrer' {...props} /> : <NextLink href={href} {...props} />;

export const ButtonLink = ({ href, className = `bg-ink text-white`, children }: Props) => (
	<SmartLink
		href={href}
		className={`inline-flex items-center min-h-[48px] px-6 font-bold rounded-md transition-opacity hover:opacity-90 ${focus} ${className}`}
	>
		{children}
	</SmartLink>
);

export const TextLink = ({ href, className = ``, children }: Props) => (
	<SmartLink
		href={href}
		className={`inline-flex items-center min-h-[48px] font-bold underline underline-offset-4 hover:decoration-[3px] rounded-sm ${focus} ${className}`}
	>
		{children}
	</SmartLink>
);
