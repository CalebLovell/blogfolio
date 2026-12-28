import { spawn } from "node:child_process";
import { copyFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

/**
 * Takes the README's screenshots, the way a 1920×1080 laptop shows the site.
 * Run with `npm run screenshots`, which builds the site first, and commit the output.
 */

const PORT = 3108;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const OUTPUT_DIR = path.resolve(".github/assets/screenshots");

const PAGES = [
	{ name: "home", path: "/" },
	{ name: "blog", path: "/blog" },
	{ name: "portfolio", path: "/portfolio" },
	{ name: "music", path: "/personal/music" },
	{ name: "contact", path: "/contact" },
];

const server = spawn(
	process.execPath,
	["node_modules/next/dist/bin/next", "start", "-p", String(PORT)],
	{ stdio: "ignore" },
);

const waitForServer = async () => {
	for (let attempt = 0; attempt < 60; attempt++) {
		const isUp = await fetch(ORIGIN).then(
			(res) => res.ok,
			() => false,
		);
		if (isUp) return;
		await new Promise((resolve) => setTimeout(resolve, 500));
	}
	throw new Error("The site didn't start. Has it been built?");
};

const browser = await chromium.launch();
try {
	await waitForServer();
	await mkdir(OUTPUT_DIR, { recursive: true });
	for (const { name, path: route } of PAGES) {
		const page = await browser.newPage({
			viewport: { width: 1920, height: 1080 },
			colorScheme: "light",
			reducedMotion: "reduce",
		});
		const response = await page.goto(ORIGIN + route);
		if (!response?.ok()) {
			throw new Error(`${route} answered ${response?.status()}`);
		}
		await page.evaluate(() => document.fonts.ready);
		// Pictures further down load when they come into view, so make sure those on screen have
		await page.waitForLoadState("networkidle");
		const file = path.join(OUTPUT_DIR, `${name}.jpg`);
		await page.screenshot({
			path: file,
			type: "jpeg",
			quality: 85,
			animations: "disabled",
		});
		await page.close();
		console.log(
			`${name}.jpg: ${Math.round((await stat(file)).size / 1024)} KB`,
		);
	}
	// The portfolio shows the home page too
	await copyFile(
		path.join(OUTPUT_DIR, "home.jpg"),
		path.resolve("public/projects/blogfolio.jpg"),
	);
} finally {
	await browser.close();
	server.kill();
}
