interface Picture {
	src: string;
	alt: string;
	width: number;
	height: number;
}

interface Section {
	title: string;
	// Caleb's own words, mostly from the blog posts and SteelPoll's README
	text?: string[];
	link?: { label: string; href: string };
	// What is missing. Shown on previews in place of the text, and never on the live site
	draft?: string;
}

export interface Project {
	slug: string;
	title: string;
	tagline: string;
	summary: string;
	// The project's own colors, as Tailwind classes
	colors: { band: string; button: string; pale: string };
	cover: Picture;
	action: { label: string; href: string };
	codeUrl: string;
	facts: { label: string; value?: string; draft?: string }[];
	why: Section;
	features: { title: string; text: string; picture: Picture }[];
	hardPart: Section;
	next: Section;
}

export const projects: Project[] = [
	{
		slug: `songbook`,
		title: `Songbook`,
		tagline: `A record of every bird singing in your yard.`,
		summary: `A record of every bird singing in your yard. A small computer listens around the clock, names each bird by its song, and paints the day as it happens. No account, no subscription, no cloud.`,
		colors: { band: `bg-[#1f3d12] text-white`, button: `bg-white text-[#1f3d12]`, pale: `bg-[#f1f5ec]` },
		cover: {
			src: `/projects/songbook-birds.webp`,
			alt: `Paintings of the birds heard today, with the most frequent drawn largest`,
			width: 1676,
			height: 1348,
		},
		action: { label: `Open the live demo`, href: `https://songbookbirds.com` },
		codeUrl: `https://github.com/CalebLovell/Songbook`,
		facts: [
			{ label: `Started`, value: `July 2026` },
			{ label: `Runs on`, value: `Raspberry Pi with a USB microphone` },
			{ label: `Listens with`, value: `BirdNET` },
			{ label: `Built with`, value: `Python, TypeScript, React, TanStack Start and SQLite` },
			{ label: `Grew out of`, value: `BirdNET-Pi, an open source project` },
		],
		why: { title: `Why I made it`, draft: `Two or three sentences on where the idea came from.` },
		features: [
			{
				title: `See who sings when`,
				text: `Every detection, by species, hour by hour through the day.`,
				picture: {
					src: `/projects/songbook-hours.webp`,
					alt: `A table of birds, with the number of times each was heard in every hour of the day`,
					width: 1157,
					height: 715,
				},
			},
			{
				title: `Learn the calls`,
				text: `A listening quiz built from the station's own recordings.`,
				picture: {
					src: `/projects/songbook-quiz.webp`,
					alt: `A quiz that plays a recording and offers four birds to choose from`,
					width: 1680,
					height: 750,
				},
			},
			{
				title: `Follow one bird all year`,
				text: `Each species has its own page, with its history and its best recording.`,
				picture: {
					src: `/projects/songbook-cardinal.webp`,
					alt: `The Northern Cardinal page, with a year of detections, its best recording and its busiest hours`,
					width: 1617,
					height: 1050,
				},
			},
			{
				title: `Share the day`,
				text: `Any day, week, month or year becomes a painted card of the birds you heard, ready to post or send to friends.`,
				picture: {
					src: `/projects/songbook-share.webp`,
					alt: `A card for one day in July, with paintings of 41 species and the five heard most`,
					width: 1080,
					height: 1920,
				},
			},
		],
		hardPart: { title: `The hard part`, draft: `One problem that took real thought, and what you did about it.` },
		next: { title: `What I'd do next`, draft: `What is missing, or what you learned.` },
	},
	{
		slug: `latamap`,
		title: `LataMap`,
		tagline: `Two and a half centuries of Latin American politics on one map.`,
		summary: `Choose a date to see who ran each country in Latin America, or press play and watch the politics of the region evolve over the centuries.`,
		colors: { band: `bg-[#fde3bf] text-[#3a0a0c]`, button: `bg-[#a30d14] text-white`, pale: `bg-[#fdf3e4]` },
		cover: {
			src: `/projects/latamap-map.webp`,
			alt: `The map in June 2023 with Brazil selected, and each country colored by the politics of its leader`,
			width: 784,
			height: 885,
		},
		action: { label: `Open the map`, href: `https://www.latamap.com/` },
		codeUrl: `https://github.com/CalebLovell/latamap`,
		facts: [
			{ label: `Launched`, value: `June 2023` },
			{ label: `Leaders`, value: `Nearly 2,000` },
			{ label: `Countries`, value: `23` },
			{ label: `Built with`, value: `D3, React, TypeScript and Postgres` },
		],
		why: {
			title: `Why I made it`,
			text: [
				`In May of 2017, I graduated university with a degree in Political Science. Thus marks the last time I have ever used my degree in any practical way.`,
				`Despite my love for politics, the Spanish and Portuguese languages, and an obsession with Latin American history, I have yet to ever put them to much professional use.`,
			],
			link: { label: `Read how I built it`, href: `/blog/building-latamap-website` },
		},
		features: [
			{
				title: `Then it went viral`,
				text: `The project received thousands of replies and quote tweets. A professor reached out to say he intended to use it for teaching, and plenty of other people had complaints.`,
				picture: {
					src: `/twitter-meme.jpg`,
					alt: `Meme of a woman shouting at a cat. She is Twitter accusing me of intentionally spreading fascist propaganda. The cat is me, waking up in shock that more than 2 people have found my website.`,
					width: 891,
					height: 500,
				},
			},
			{
				title: `The events behind the map`,
				text: `A timeline of revolutions and declarations of independence runs beside the map.`,
				picture: {
					src: `/latamap.png`,
					alt: `The map in June 2023, with a list of historical events beside it`,
					width: 1917,
					height: 934,
				},
			},
		],
		hardPart: {
			title: `The hard part`,
			text: [
				`Even in the most stable countries, political affiliation is an ever-changing, hotly debated topic! So to actually record clean, meaningful data for nearly 2000 different leaders from the last 250 years was next to impossible.`,
				`In the end, all I could do was try my best.`,
			],
			link: { label: `Read about the complaints`, href: `/blog/going-viral-on-twitter` },
		},
		next: {
			title: `What I'd do next`,
			text: [
				`So yes, the borders have changed, and my map does not reflect those changes! Sorry. Perhaps I will find the time in the future to come back to this problem.`,
			],
		},
	},
	{
		slug: `steelpoll`,
		title: `SteelPoll`,
		tagline: `Polls that show how much the voting system matters.`,
		summary: `Make a poll, share it with friends and watch the votes arrive. You can vote with First Past The Post, Ranked Choice and STAR. No ads, and no account needed.`,
		colors: { band: `bg-[#1b3fae] text-white`, button: `bg-white text-[#1b3fae]`, pale: `bg-[#edf1fc]` },
		cover: {
			src: `/steelpoll_results.png`,
			alt: `SteelPoll results for the question What is the best fruit, won by banana`,
			width: 1056,
			height: 659,
		},
		action: { label: `Make a poll`, href: `https://www.steelpoll.com/` },
		codeUrl: `https://github.com/CalebLovell/steelpoll`,
		facts: [
			{ label: `Started`, value: `2021` },
			{ label: `Voting systems`, value: `First Past The Post, Ranked Choice and STAR` },
			{ label: `Built with`, value: `Next.js, TypeScript, Firebase and D3` },
		],
		why: {
			title: `Why I made it`,
			text: [
				`Once upon a time, I studied political science and became fascinated by the way different voting systems prioritize different values, and can lead to vastly different outcomes.`,
			],
		},
		features: [],
		hardPart: { title: `The hard part`, draft: `One problem that took real thought, and what you did about it.` },
		next: { title: `What I'd do next`, draft: `What is missing, or what you learned.` },
	},
];
