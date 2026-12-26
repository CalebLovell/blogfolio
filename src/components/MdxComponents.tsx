import NextImage from 'next/image';
import NextLink from 'next/link';
import React from 'react';

export const MdxComponents = {
	h1: (props: any) => <h1 className='mt-4 mb-4 text-4xl font-bold' {...props} />,
	h2: (props: any) => <h2 className='mt-4 mb-3 text-2xl font-bold' {...props} />,
	h3: (props: any) => <h3 className='mt-12 mb-4 text-2xl font-extrabold leading-tight tracking-tight lg:text-3xl' {...props} />,
	h4: (props: any) => <h4 className='mt-9 mb-3 text-xl font-bold' {...props} />,
	p: (props: any) => <p className='mb-5' {...props} />,
	a: ({ href = ``, ...props }) => {
		if (href.startsWith(`http`)) {
			return (
				<a
					className='font-medium underline underline-offset-4 decoration-2 decoration-[#8aa37b] hover:decoration-current rounded-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600'
					href={href}
					target='_blank'
					rel='noreferrer'
					{...props}
				/>
			);
		}

		return (
			<NextLink
				href={href}
				className='font-medium underline underline-offset-4 decoration-2 decoration-[#8aa37b] hover:decoration-current rounded-sm focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600'
				{...props}
			/>
		);
	},
	ul: (props: any) => <ul className='pl-5 my-5 list-disc' {...props} />,
	ol: (props: any) => <ol className='pl-5 my-5 list-decimal' {...props} />,
	li: (props: any) => <li className='pl-2 my-3' {...props} />,
	strong: (props: any) => <strong className='font-semibold' {...props} />,
	NextImage: ({ ...props }: { children: React.ReactNode }) => {
		return (
			<div className='my-5'>
				<NextImage className='rounded-md' {...(props as any)} />
			</div>
		);
	},
	img: ({ ...props }: { children: React.ReactNode }) => (
		<div className='my-5'>
			<NextImage className='rounded-md' {...(props as any)} />
		</div>
	),
	blockquote: (props: any) => <blockquote className='pl-4 my-4 font-medium border-l-4 border-line' {...props} />,
	del: (props: any) => <del className='line-through' {...props} />,
	pre: ({ children, ...props }: { children: React.ReactNode }) => {
		return (
			<pre className='' {...props}>
				{children}
			</pre>
		);
	},
	code: ({ children }: { children: React.ReactNode }) => {
		return <code className='px-1.5 py-0.5 text-[0.85em] font-mono font-medium rounded-md bg-leaf break-words'>{children}</code>;
	},
};
