import { container } from '@components/site/SiteLayout';
import { ballots, choices, countFirstPastThePost, countRankedChoice, countSTAR } from '@utils/votingExample';

const firstPastThePost = countFirstPastThePost(ballots);
const rankedChoice = countRankedChoice(ballots);
const star = countSTAR(ballots);

const systems = [
	{
		name: `First Past The Post`,
		...firstPastThePost,
		unit: `votes`,
		reason: `Only first choices count, and ${choices[firstPastThePost.winner]} has the most.`,
	},
	{
		name: `Ranked Choice`,
		...rankedChoice,
		unit: `votes`,
		reason: `${choices[rankedChoice.eliminated]} has the fewest first choices, so it goes out and its votes move to ${
			choices[rankedChoice.winner]
		}.`,
	},
	{
		name: `STAR`,
		...star,
		unit: `stars`,
		reason: `The two with the most stars go to a runoff, and ${star.runoff} of 100 voters prefer ${choices[star.winner]}.`,
	},
];

const barColors = [`bg-[#c2410c]`, `bg-[#0f766e]`, `bg-[#1b3fae]`];

export const ThreeWinners = () => (
	<section className='bg-[#edf1fc]'>
		<div className={`${container} py-14 lg:py-20`}>
			<h2 className='max-w-3xl text-3xl font-extrabold leading-tight tracking-tight lg:text-5xl'>Same 100 votes, three different winners</h2>
			<p className='max-w-2xl mt-4'>A made-up poll about dinner. Everyone gives each choice one to five stars:</p>
			<ul className='grid gap-3 mt-5 sm:grid-cols-3'>
				{ballots.map(({ count, stars }) => (
					<li key={count} className='px-5 py-4 bg-white rounded-md'>
						<p className='font-bold'>{count} people</p>
						<p className='text-base'>{choices.map((choice, i) => `${choice} ${stars[i]}`).join(`, `)}</p>
					</li>
				))}
			</ul>
			<div className='grid gap-10 mt-12 lg:grid-cols-3'>
				{systems.map(({ name, votes, winner, unit, reason }) => (
					<div key={name}>
						<h3 className='text-lg font-bold'>{name}</h3>
						<p className='text-4xl font-extrabold tracking-tight'>{choices[winner]} wins</p>
						<ul className='mt-4 space-y-2 text-base'>
							{choices.map((choice, i) => (
								<li key={choice} className='grid grid-cols-[4rem_1fr_5rem] items-center gap-3'>
									<span className={i === winner ? `font-bold` : ``}>{choice}</span>
									<span className='h-5'>
										<span
											className={`block h-full rounded-sm ${barColors[i]} ${i === winner ? `` : `opacity-40`}`}
											style={{ width: `${(votes[i] / Math.max(...votes)) * 100}%` }}
										/>
									</span>
									<span className={i === winner ? `font-bold` : ``}>{votes[i] ? `${votes[i]} ${unit}` : `Out`}</span>
								</li>
							))}
						</ul>
						<p className='mt-4 text-base'>{reason}</p>
					</div>
				))}
			</div>
		</div>
	</section>
);
