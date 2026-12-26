/* eslint-disable @typescript-eslint/no-require-imports */
const { withSentryConfig } = require(`@sentry/nextjs/config`);

const nextConfig = {
	reactStrictMode: true,
	// Notes about text that is still missing show everywhere except on the live site
	env: { SHOW_DRAFTS: process.env.VERCEL_ENV === `production` ? `` : `yes` },
	async redirects() {
		// Addresses from before the redesign
		return [
			{ source: `/portfolio`, destination: `/projects`, permanent: true },
			{ source: `/personal/tech`, destination: `/about`, permanent: true },
			{ source: `/personal/map`, destination: `/about#travel`, permanent: true },
		];
	},
};

module.exports = withSentryConfig(nextConfig, {
	org: `caleb-lovell`,
	project: `blogfolio`,
	silent: true,
	telemetry: false,
	// A failed source map upload (e.g. an expired auth token) should not block a deploy
	errorHandler: error => console.warn(`Sentry: ${error.message}`),
});
