// The small cards on the home page. The portfolio has the details, from utils/projects.ts
export interface HomeProject {
	slug: string;
	title: string;
	description: string;
	image: { url: string; alt: string; width: number; height: number };
}

export const homeProjects: HomeProject[] = [
	{
		slug: `songbook`,
		title: `Songbook`,
		description: `A record of every bird singing in your yard. A small computer listens around the clock, names each bird by its song, and paints the day as it happens.`,
		image: { url: `/projects/songbook-site.webp`, alt: `The Songbook website, with a day's birds listed beside their paintings`, width: 1920, height: 1080 },
	},
	{
		slug: `latamap`,
		title: `Latin American Political History Map`,
		description: `A map and timeline of the political history of Latin America. Choose a date to explore the political landscape of a particular year, or press play and watch the politics of the region evolve over the centuries.`,
		image: { url: `/latamap.png`, alt: `A screenshot of the map set to January 1st, 2023`, width: 1094, height: 533 },
	},
	{
		slug: `steelpoll`,
		title: `SteelPoll`,
		description: `A web app for making real-time, privacy-focused polls that you can share with your friends. You can vote with First Past The Post, Ranked Choice and STAR voting systems.`,
		image: { url: `/steelpoll.png`, alt: `The SteelPoll home page`, width: 1094, height: 684 },
	},
];
