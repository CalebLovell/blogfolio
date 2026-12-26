/* eslint-disable @typescript-eslint/no-require-imports */
const { withSentryConfig } = require(`@sentry/nextjs/config`);

const nextConfig = {
	reactStrictMode: true,
	// Notes about text that is still missing show everywhere except on the live site
	env: { SHOW_DRAFTS: process.env.VERCEL_ENV === `production` ? `` : `yes` },
	// 90 keeps the small text in the portfolio screenshots sharp
	images: { qualities: [75, 90] },
	async redirects() {
		return [
			{
				source: `/projects`,
				destination: `/portfolio`,
				permanent: true,
			},
			{
				source: `/personal/tech`,
				destination: `/personal/about`,
				permanent: true,
			},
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
