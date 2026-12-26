export const choices = [`Pizza`, `Tacos`, `Sushi`] as const;

export interface BallotGroup {
	count: number;
	// Stars from 1 to 5 for each choice, in order
	stars: number[];
}

// A made-up poll where each voting system picks a different winner
export const ballots: BallotGroup[] = [
	{ count: 40, stars: [5, 3, 1] },
	{ count: 35, stars: [1, 4, 5] },
	{ count: 25, stars: [1, 5, 3] },
];

const sum = (values: number[]) => values.reduce((total, x) => total + x, 0);
const highest = (values: number[]) => values.indexOf(Math.max(...values));

const countFavorites = (groups: BallotGroup[], remaining: number[]) =>
	choices.map((_, choice) =>
		sum(groups.filter(({ stars }) => remaining.every(x => stars[x] <= stars[choice]) && remaining.includes(choice)).map(x => x.count))
	);

export const countFirstPastThePost = (groups: BallotGroup[]) => {
	const votes = countFavorites(groups, [0, 1, 2]);
	return { votes, winner: highest(votes) };
};

// With three choices, there is only one to eliminate
export const countRankedChoice = (groups: BallotGroup[]) => {
	const firstRound = countFavorites(groups, [0, 1, 2]);
	const eliminated = firstRound.indexOf(Math.min(...firstRound));
	const votes = countFavorites(
		groups,
		[0, 1, 2].filter(x => x !== eliminated)
	);
	return { votes, winner: highest(votes), eliminated };
};

export const countSTAR = (groups: BallotGroup[]) => {
	const votes = choices.map((_, choice) => sum(groups.map(({ count, stars }) => count * stars[choice])));
	const [first, second] = [0, 1, 2].sort((a, b) => votes[b] - votes[a]);
	const prefer = (a: number, b: number) => sum(groups.filter(({ stars }) => stars[a] > stars[b]).map(x => x.count));
	const winner = prefer(first, second) >= prefer(second, first) ? first : second;
	return { votes, winner, runoff: Math.max(prefer(first, second), prefer(second, first)) };
};
