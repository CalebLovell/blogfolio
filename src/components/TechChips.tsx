import {
	SiD3dotjs,
	SiFirebase,
	SiNextdotjs,
	SiPostgresql,
	SiPrisma,
	SiPython,
	SiRaspberrypi,
	SiReact,
	SiRemix,
	SiSqlite,
	SiTailwindcss,
	SiTypescript,
} from '@icons-pack/react-simple-icons';

const icons = {
	'D3.js': <SiD3dotjs fr={12} />,
	Firebase: <SiFirebase fr={12} />,
	'Next.js': <SiNextdotjs fr={12} />,
	Postgres: <SiPostgresql fr={12} />,
	Prisma: <SiPrisma fr={12} />,
	Python: <SiPython fr={12} />,
	'Raspberry Pi': <SiRaspberrypi fr={12} />,
	'React.js': <SiReact fr={12} />,
	'Remix Run': <SiRemix fr={12} />,
	SQLite: <SiSqlite fr={12} />,
	'Tailwind CSS': <SiTailwindcss fr={12} />,
	// The icon set doesn't have one
	'TanStack Start': null,
	TypeScript: <SiTypescript fr={12} />,
};

export type TechName = keyof typeof icons;

export const TechChips = ({ tech }: { tech: TechName[] }) => (
	<div>
		<p className='text-sm font-semibold tracking-tighter text-gray-400'>Major Technologies Used:</p>
		<ul className='flex flex-wrap gap-2 mt-2'>
			{tech.map(name => (
				<li key={name} className='flex items-center px-3 py-1 bg-gray-900 rounded-md'>
					<span className='text-gray-200'>{name}</span>
					{icons[name] && <span className='ml-2 text-red-400'>{icons[name]}</span>}
				</li>
			))}
		</ul>
	</div>
);

// A quieter version for the portfolio cards
export const TechLine = ({ tech }: { tech: TechName[] }) => (
	<ul aria-label='Major technologies used' className='flex flex-wrap text-xs text-gray-400 gap-x-4 gap-y-2'>
		{tech.map(name => (
			<li key={name} className='flex items-center'>
				{icons[name] && <span className='mr-1.5 text-red-400 [&_svg]:w-3.5 [&_svg]:h-3.5'>{icons[name]}</span>}
				{name}
			</li>
		))}
	</ul>
);
