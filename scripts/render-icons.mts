import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

/**
 * Draws the social preview image and every icon from the real logo, public/icon.svg.
 * Run with `npm run icons` after changing the logo, photo, name or tagline, and commit the output.
 */

const PUBLIC_DIR = path.resolve("public");

const logo = await readFile(path.join(PUBLIC_DIR, "icon.svg"), "utf8");
const font = await readFile(path.join(PUBLIC_DIR, "fonts/inter-latin.woff2"));
const photo = await readFile(path.join(PUBLIC_DIR, "profile.jpg"));
const logoUrl = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

const previewCard = `<!doctype html><style>
	@font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${font.toString("base64")}); }
	* { margin: 0; box-sizing: border-box; }
	body { width: 1200px; height: 630px; background: #111827; font-family: Inter; color: #e5e7eb;
		border-top: 12px solid; border-image: linear-gradient(90deg, #c084fc, #ec4899, #ef4444) 1;
		display: flex; align-items: center; justify-content: center; gap: 64px; }
	img { width: 280px; height: 280px; border-radius: 50%; object-fit: cover; }
	h1 { font-size: 104px; font-weight: 800; letter-spacing: -0.03em; }
	p { margin-top: 20px; font-size: 40px; color: #9ca3af; }
</style>
<img src="data:image/jpeg;base64,${photo.toString("base64")}" alt="">
<div><h1>Caleb Lovell</h1><p>Portfolio, blog, travel and music</p></div>`;

// The logo is small enough to fit the middle 80%, which Android never crops
const icon = `<!doctype html><style>* { margin: 0; } img { display: block; width: 100vw; }</style><img src="${logoUrl}" alt="">`;

const IMAGES = [
	{ file: "og-image.png", width: 1200, height: 630, html: previewCard },
	{ file: "apple-touch-icon.png", width: 180, html: icon },
	{ file: "icon-192.png", width: 192, html: icon },
	{ file: "icon-512.png", width: 512, html: icon },
	{
		file: "icon-maskable-512.png",
		width: 512,
		html: icon,
	},
	{ file: "favicon.ico", width: 32, html: icon },
];

/** An .ico file is a PNG with a short header in front */
const toIco = (png: Buffer, size: number) => {
	const header = Buffer.alloc(22);
	header.writeUInt16LE(1, 2); // It's an icon
	header.writeUInt16LE(1, 4); // with one image
	header.writeUInt8(size, 6);
	header.writeUInt8(size, 7);
	header.writeUInt16LE(1, 10); // color planes
	header.writeUInt16LE(32, 12); // bits per pixel
	header.writeUInt32LE(png.byteLength, 14);
	header.writeUInt32LE(header.byteLength, 18);
	return Buffer.concat([header, png]);
};

const browser = await chromium.launch();
try {
	for (const { file, width, height = width, html } of IMAGES) {
		const page = await browser.newPage({ viewport: { width, height } });
		await page.setContent(html, { waitUntil: "networkidle" });
		await page.evaluate(() => document.fonts.ready);
		const png = await page.screenshot({ omitBackground: true });
		await writeFile(
			path.join(PUBLIC_DIR, file),
			file.endsWith(".ico") ? toIco(png, width) : png,
		);
		await page.close();
		console.log(`${file}: ${Math.round(png.byteLength / 1024)} KB`);
	}
} finally {
	await browser.close();
}
