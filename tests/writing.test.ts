import { getAllPostsMeta } from '@utils/mdx';
import { ballots, choices, countFirstPastThePost, countRankedChoice, countSTAR } from '@utils/votingExample';
import { getRelatedPosts, groupPosts } from '@utils/writing';
import { expect, it } from 'vitest';

it(`picks a different winner with each voting system`, () => {
	// SteelPoll's own code gives the same three winners for these votes
	expect(choices[countFirstPastThePost(ballots).winner]).toBe(`Pizza`);
	expect(choices[countRankedChoice(ballots).winner]).toBe(`Sushi`);
	expect(choices[countSTAR(ballots).winner]).toBe(`Tacos`);
	expect(countFirstPastThePost(ballots).votes).toEqual([40, 25, 35]);
	expect(countRankedChoice(ballots).votes).toEqual([40, 0, 60]);
	expect(countSTAR(ballots)).toMatchObject({ votes: [260, 385, 290], runoff: 65 });
});

it(`lists every post once, except the paywall one`, () => {
	const posts = getAllPostsMeta();
	const listed = groupPosts(posts).flatMap(x => x.posts.map(post => post.slug));
	const missing = posts.map(x => x.slug).filter(slug => !listed.includes(slug));
	expect(missing).toEqual([`access-paywalled-articles-free-google-chrome`]);
	expect(groupPosts(posts).map(x => x.posts.length)).toEqual([2, 3, 3]);
});

it(`suggests other posts to read, never the same one`, () => {
	const posts = getAllPostsMeta();
	posts.forEach(({ slug }) => {
		const related = getRelatedPosts(posts, slug).map(x => x.slug);
		expect(related.length).toBeGreaterThan(0);
		expect(related).not.toContain(slug);
	});
});
