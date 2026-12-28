import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
	"/",
	"/blog",
	"/blog/building-latamap-website",
	"/blog/essential-chrome-extensions",
	"/portfolio",
	"/personal/tech",
	"/personal/map",
	"/personal/music",
	"/contact",
	"/not-a-page",
];

test.beforeEach(async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	// Google's map isn't ours to test
	await page.route("https://www.google.com/**", (route) =>
		route.fulfill({
			contentType: "text/html",
			body: "<html lang=en><title>Map</title><h1>Map</h1></html>",
		}),
	);
});

for (const path of PAGES) {
	test(`${path} is accessible and fits the screen`, async ({ page }) => {
		const errors: string[] = [];
		page.on("pageerror", (error) => errors.push(error.message));
		await page.goto(path);
		const { violations } = await new AxeBuilder({ page }).analyze();
		const problems = violations.flatMap(({ id, nodes }) =>
			nodes.map((x) => `${id}: ${x.html}`),
		);
		expect(problems).toEqual([]);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - innerWidth,
		);
		expect(overflow).toBeLessThanOrEqual(0);
		expect(errors).toEqual([]);
	});
}

test("every page in the sitemap works and has its own title and description", async ({
	request,
}) => {
	const sitemap = await (await request.get("/sitemap.xml")).text();
	const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
		([, url]) => url,
	);
	expect(urls.length).toBeGreaterThan(10);
	const titles = new Set<string | undefined>();
	const descriptions = new Set<string | undefined>();
	for (const url of urls) {
		const { pathname } = new URL(url);
		const res = await request.get(pathname);
		expect(res.status(), pathname).toBe(200);
		const html = await res.text();
		titles.add(html.match(/<title[^>]*>(.*?)<\/title>/)?.[1]);
		descriptions.add(
			html.match(/<meta name="description" content="(.*?)"/)?.[1],
		);
	}
	expect(titles.size).toBe(urls.length);
	expect(descriptions.size).toBe(urls.length);
});

for (const path of ["/", "/portfolio", "/blog", "/personal/music"]) {
	test(`every picture on ${path} loads`, async ({ page }) => {
		await page.goto(path);
		for (const image of await page.locator("main img").all()) {
			await image.scrollIntoViewIfNeeded();
			await expect
				.poll(() => image.evaluate((x: HTMLImageElement) => x.naturalWidth))
				.toBeGreaterThan(0);
		}
	});
}

test("links to the site have a title, description and a full-size image", async ({
	page,
	request,
}) => {
	await page.goto("/contact?utm_source=test");
	await expect(page).toHaveTitle("Contact Me | Caleb Lovell");
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		"href",
		"https://www.caleblovell.com/contact",
	);
	await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
		"content",
		"Contact Me",
	);
	const url = await page
		.locator('meta[property="og:image"]')
		.getAttribute("content");
	const image = await request.get(new URL(url ?? "").pathname);
	const png = await image.body();
	expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});

test("every icon loads", async ({ page, request }) => {
	await page.goto("/");
	const links = await page
		.locator('link[rel*="icon"]')
		.evaluateAll((all) => all.map((x) => x.getAttribute("href") ?? ""));
	const manifest = await (await request.get("/site.webmanifest")).json();
	const icons = manifest.icons.map((x: { src: string }) => x.src);
	expect(links.length + icons.length).toBe(6);
	for (const src of [...links, ...icons]) {
		expect((await request.get(src)).status(), src).toBe(200);
	}
});

test("security headers, security.txt and llms.txt are served", async ({
	request,
}) => {
	const headers = (await request.get("/")).headers();
	expect(headers["content-security-policy"]).toContain("frame-ancestors");
	expect(headers["x-content-type-options"]).toBe("nosniff");
	expect(headers["x-powered-by"]).toBeUndefined();

	const text = await (await request.get("/.well-known/security.txt")).text();
	expect(text).toMatch(/^Contact: https:/m);
	const expires = text.match(/^Expires: (.+)$/m)?.[1] ?? "";
	expect(new Date(expires).getTime()).toBeGreaterThan(Date.now());

	const llms = await (await request.get("/llms.txt")).text();
	expect(llms).toContain("/blog/building-latamap-website");
});
