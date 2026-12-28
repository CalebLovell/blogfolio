// Runs before every build (see "prebuild" in package.json), so new posts are added automatically
const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");

const SITE = "https://www.caleblovell.com";
const root = path.join(__dirname, "..");

const pages = [
	{ path: "/", title: "Home" },
	{ path: "/blog", title: "Blog" },
	{ path: "/portfolio", title: "Portfolio" },
	{ path: "/personal/tech", title: "Tech stack" },
	{ path: "/personal/map", title: "Travel map" },
	{ path: "/personal/music", title: "Music" },
	{ path: "/contact", title: "Contact" },
];
const posts = fs
	.readdirSync(path.join(root, "posts"))
	.filter((file) => file.endsWith(".mdx"))
	.map((file) => {
		const { data } = matter(
			fs.readFileSync(path.join(root, "posts", file), "utf8"),
		);
		return {
			path: `/blog/${file.replace(".mdx", "")}`,
			title: data.title,
			description: data.description,
			index: data.index,
		};
	})
	.sort((a, b) => b.index - a.index);

const url = (page) => SITE + encodeURI(page.path);
const link = (page) =>
	`- [${page.title}](${url(page)})${page.description ? `: ${page.description}` : ""}`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages, ...posts].map((x) => `\t<url><loc>${url(x)}</loc></url>`).join("\n")}
</urlset>
`;

const llms = `# Caleb Lovell

> The personal website of Caleb Lovell, a software developer: a portfolio, a blog about tech and travel, and a contact form.

## Pages

${pages.map(link).join("\n")}

## Blog posts

${posts.map(link).join("\n")}

## Projects

- [LataMap](https://www.latamap.com/): A map and timeline of the political history of Latin America
- [SteelPoll](https://www.steelpoll.com/): Real-time polls with First Past the Post, Ranked Choice and STAR voting
`;

fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "public", "llms.txt"), llms);
