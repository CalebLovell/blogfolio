// The projects on the home page, which hasn't been redesigned yet. Every other page uses utils/projects.ts
export interface HomeProject {
	title: string;
	description: string;
	image: { url: string; alt: string; width: number; height: number };
	websiteUrl: string;
}

export const homeProjects: HomeProject[] = [
	{
		title: `Latin American Political History Map`,
		description: `A map and timeline of the political history of Latin America. Choose a date to explore the political landscape of a particular year, or press play and watch the politics of the region evolve over the centuries.`,
		image: { url: `/latamap.png`, alt: `A screenshot of the map set to January 1st, 2023`, width: 1094, height: 533 },
		websiteUrl: `https://www.latamap.com/`,
	},
	{
		title: `SteelPoll`,
		description: `A web app for making real-time, privacy-focused polls that you can share with your friends. You can vote with First Past The Post, Ranked Choice and STAR voting systems.`,
		image: { url: `/steelpoll.png`, alt: `steelpoll results page`, width: 1094, height: 684 },
		websiteUrl: `https://www.steelpoll.com/`,
	},
	{
		title: `Portfolio and Blog`,
		description: `My personal website is what you are viewing right now! It's a blog, portfolio, contact form, and space for me to experiment with stuff.`,
		image: { url: `/blogfolio.png`, alt: `the website's home page`, width: 1094, height: 684 },
		websiteUrl: `https://www.caleblovell.com/`,
	},
];
