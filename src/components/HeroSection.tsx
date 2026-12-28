interface Props {
	children?: React.ReactNode;
	title: string;
	subtitle: string;
}

export const HeroSection: React.FC<Props> = ({ title, subtitle, children }) => {
	return (
		<section className="flex w-full flex-col items-center p-2">
			<h1 className="text-center text-3xl font-extrabold tracking-tight text-gray-200 sm:text-4xl">
				{title}
			</h1>
			<h2 className="mt-2 max-w-2xl text-center text-lg text-gray-400 sm:mt-3">
				{subtitle}
			</h2>
			{children}
		</section>
	);
};
