/* eslint-disable @typescript-eslint/no-require-imports */
// Runs before every build (see "prebuild" in package.json), so new posts are added automatically
const fs = require(`fs`);
const path = require(`path`);

const SITE = `https://www.caleblovell.com`;
const root = path.join(__dirname, `..`);

const pages = [
	`/`,
	`/blog`,
	`/portfolio`,
	`/portfolio/songbook`,
	`/portfolio/latamap`,
	`/portfolio/steelpoll`,
	`/personal/about`,
	`/personal/map`,
	`/personal/music`,
	`/contact`,
];
const posts = fs
	.readdirSync(path.join(root, `posts`))
	.filter(file => file.endsWith(`.mdx`))
	.map(file => `/blog/${file.replace(`.mdx`, ``)}`);

const urls = [...pages, ...posts].map(url => `\t<url><loc>${SITE}${encodeURI(url)}</loc></url>`).join(`\n`);

fs.writeFileSync(
	path.join(root, `public`, `sitemap.xml`),
	`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
