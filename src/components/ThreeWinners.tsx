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

export const ThreeWinners = () => (
	<section>
		<h2 className='text-2xl font-semibold tracking-tight text-gray-200'>Same 100 votes, three different winners</h2>
		<p className='mt-1 text-gray-400'>A made-up poll about dinner. Everyone gives each choice one to five stars:</p>
		<ul className='grid gap-4 mt-4 sm:grid-cols-3'>
			{ballots.map(({ count, stars }) => (
				<li key={count} className='p-4 bg-gray-800 rounded-md'>
					<p className='font-medium text-gray-200'>{count} people</p>
					<p className='text-sm text-gray-400'>{choices.map((choice, i) => `${choice} ${stars[i]}`).join(`, `)}</p>
				</li>
			))}
		</ul>
		<div className='grid gap-4 mt-4 lg:grid-cols-3'>
			{systems.map(({ name, votes, winner, unit, reason }) => (
				<div key={name} className='p-4 bg-gray-800 rounded-md'>
					<h3 className='text-sm font-semibold text-gray-400'>{name}</h3>
					<p className='text-2xl font-bold text-gray-200'>{choices[winner]} wins</p>
					<ul className='mt-4 space-y-2 text-sm text-gray-200'>
						{choices.map((choice, i) => (
							<li key={choice} className={`grid grid-cols-[3rem_1fr_4.5rem] items-center gap-3 ${i === winner ? `font-bold` : ``}`}>
								<span>{choice}</span>
								<span className='h-4'>
									<span
										className={`block h-full rounded-sm ${i === winner ? `bg-red-600` : `bg-gray-600`}`}
										style={{ width: `${(votes[i] / Math.max(...votes)) * 100}%` }}
									/>
								</span>
								<span>{votes[i] ? `${votes[i]} ${unit}` : `Out`}</span>
							</li>
						))}
					</ul>
					<p className='mt-4 text-sm text-gray-400'>{reason}</p>
				</div>
			))}
		</div>
	</section>
);
