import { defineConfig, devices } from "@playwright/test";

const PORT = 3107;

// Runs against a finished build, which `npm run test:e2e` makes first
export default defineConfig({
	testDir: "e2e",
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
	use: {
		baseURL: `http://127.0.0.1:${PORT}`,
		trace: "on-first-retry",
	},
	webServer: {
		command: `npx next start -p ${PORT}`,
		url: `http://127.0.0.1:${PORT}`,
		reuseExistingServer: !process.env.CI,
		// Without a password the server can't send email, even if .env.local has one
		env: { MY_EMAIL: "", MY_PASSWORD: "" },
	},
	projects: [
		{ name: "chromium", use: devices["Desktop Chrome"] },
		{ name: "phone", use: devices["Pixel 7"] },
		// Safari's and Firefox's engines. These run once a month rather than on every change
		...(process.env.ALL_BROWSERS
			? [
					{ name: "webkit", use: devices["Desktop Safari"] },
					{ name: "iphone", use: devices["iPhone 15"] },
					{ name: "firefox", use: devices["Desktop Firefox"] },
				]
			: []),
	],
});
