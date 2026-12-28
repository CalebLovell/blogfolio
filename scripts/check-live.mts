/** Checks that the live site works after a deploy. It only reads pages, so it never sends a message */

const SITE = "https://www.caleblovell.com";
const problems: string[] = [];

const check = async (path: string, expectedStatus = 200) => {
	const res = await fetch(SITE + path);
	const isRight = res.status === expectedStatus;
	console.log(`${isRight ? "ok  " : "FAIL"} ${res.status} ${path}`);
	if (!isRight) problems.push(path);
	return res.text();
};

const sitemap = await check("/sitemap.xml");
for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
	await check(new URL(url).pathname);
}

for (const path of [
	"/robots.txt",
	"/llms.txt",
	"/googlec9ed95a5a097de62.html",
	"/.well-known/security.txt",
	"/site.webmanifest",
	"/og-image.png",
	"/favicon.ico",
]) {
	await check(path);
}
// Answering at all shows that the contact form's server code loads
await check("/api/contact", 405);
await check("/not-a-page", 404);

const home = await fetch("https://caleblovell.com");
if (new URL(home.url).origin !== SITE) {
	problems.push("caleblovell.com doesn't forward to www.caleblovell.com");
}
if (!home.headers.has("content-security-policy")) {
	problems.push("the security headers are missing");
}

if (problems.length > 0) {
	console.error(`\nNot working: ${problems.join(", ")}`);
	process.exit(1);
}
