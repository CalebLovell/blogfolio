import { HeroSection } from "@components/HeroSection";
import { PageWrapper } from "@components/PageWrapper";
import { ProjectCard } from "@components/ProjectCard";
import { ProjectDivider } from "@components/ProjectDivider";
import {
	SiD3dotjs,
	SiFirebase,
	SiNextdotjs,
	SiPostgresql,
	SiPrisma,
	SiReact,
	SiRemix,
	SiTailwindcss,
	SiTypescript,
} from "@icons-pack/react-simple-icons";
import { Fragment } from "react";

export interface Project {
	title: string;
	description: string;
	shortDescription: string;
	image: { url: string; alt: string; width: number; height: number };
	websiteUrl: string;
	githubUrl: string;
	tech: { title: string; icon: React.ReactNode }[];
}

const projects: Project[] = [
	{
		title: "Latin American Political History Map",
		description:
			"A map and timeline of the political history of Latin America. Choose a date to explore the political landscape of a particular year, or press play and watch the politics of the region evolve over the centuries.",
		shortDescription: "Timeline map of Latin America",
		image: {
			url: "/projects/latamap.jpg",
			alt: "The map on June 12th, 2023, with Colombia selected",
			width: 1920,
			height: 1080,
		},
		websiteUrl: "https://www.latamap.com/",
		githubUrl: "https://github.com/CalebLovell/latamap",
		tech: [
			{ title: "D3.js", icon: <SiD3dotjs fr={12} /> },
			{ title: "Remix Run", icon: <SiRemix fr={12} /> },
			{ title: "Prisma", icon: <SiPrisma fr={12} /> },
			{ title: "Postgres", icon: <SiPostgresql fr={12} /> },
			{ title: "React.js", icon: <SiReact fr={12} /> },
			{ title: "Tailwind CSS", icon: <SiTailwindcss fr={12} /> },
			{ title: "TypeScript", icon: <SiTypescript fr={12} /> },
		],
	},
	{
		title: "SteelPoll",
		description:
			"A web app for making real-time, privacy-focused polls that you can share with your friends. You can vote with First Past The Post, Ranked Choice and STAR voting systems.",
		shortDescription: "Create and share real-time polls",
		image: {
			url: "/projects/steelpoll.jpg",
			alt: "The results of a poll about where to eat on Friday, won by tacos",
			width: 1920,
			height: 1080,
		},
		websiteUrl: "https://www.steelpoll.com/",
		githubUrl: "https://github.com/CalebLovell/steelpoll",
		tech: [
			{ title: "Next.js", icon: <SiNextdotjs fr={12} /> },
			{ title: "React.js", icon: <SiReact fr={12} /> },
			{ title: "Firebase", icon: <SiFirebase fr={12} /> },
			{ title: "D3.js", icon: <SiD3dotjs fr={12} /> },
			{ title: "Tailwind CSS", icon: <SiTailwindcss fr={12} /> },
			{ title: "TypeScript", icon: <SiTypescript fr={12} /> },
		],
	},
	{
		title: "Portfolio and Blog",
		description: `My personal website is what you are viewing right now! It's a blog, portfolio, contact form, and space for me to experiment with stuff.`,
		shortDescription: "Portfolio and blog website",
		image: {
			url: "/projects/blogfolio.jpg",
			alt: "The home page, with my latest projects",
			width: 1920,
			height: 1080,
		},
		websiteUrl: "https://www.caleblovell.com/",
		githubUrl: "https://github.com/CalebLovell/blogfolio",
		tech: [
			{ title: "Next.js", icon: <SiNextdotjs fr={12} /> },
			{ title: "React.js", icon: <SiReact fr={12} /> },
			{ title: "Tailwind CSS", icon: <SiTailwindcss fr={12} /> },
			{ title: "TypeScript", icon: <SiTypescript fr={12} /> },
		],
	},
];

export type ProjectSummary = Omit<Project, "tech">;

export const homeProjects: ProjectSummary[] = projects.map(
	({ tech, ...summary }) => summary,
);

const metadata = {
	title: `Caleb Lovell's Projects Portfolio`,
	description: `Check out some of the websites I've built`,
};

export default function Portfolio() {
	return (
		<PageWrapper metadata={metadata}>
			<HeroSection title="Portfolio" subtitle="A list of projects I've built" />
			<div className="flex justify-center">
				<section className="my-2 max-w-4xl space-y-8 px-3 md:my-8 md:space-y-10 md:px-5">
					{projects.map((x, index) => (
						<Fragment key={x.title}>
							<ProjectCard project={x} isFirst={index === 0} />
							{index !== projects.length - 1 && <ProjectDivider />}
						</Fragment>
					))}
				</section>
			</div>
		</PageWrapper>
	);
}
