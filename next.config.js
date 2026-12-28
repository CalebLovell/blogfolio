/* eslint-disable @typescript-eslint/no-require-imports */
const { withSentryConfig } = require("@sentry/nextjs/config");

const nextConfig = {
	reactStrictMode: true,
	async redirects() {
		return [
			{
				source: "/projects",
				destination: "/portfolio",
				permanent: true,
			},
		];
	},
};

module.exports = withSentryConfig(nextConfig, {
	org: "caleb-lovell",
	project: "blogfolio",
	silent: true,
	telemetry: false,
	// A failed source map upload (e.g. an expired auth token) should not block a deploy
	errorHandler: (error) => console.warn(`Sentry: ${error.message}`),
});
