// eslint-disable-next-line @typescript-eslint/no-var-requires
const { withSentryConfig } = require(`@sentry/nextjs`);

const nextConfig = {
	reactStrictMode: true,
	experimental: {
		// Loads only the icons that a page uses. Without this, every icon in the package is sent to visitors.
		modularizeImports: {
			'@icons-pack/react-simple-icons': {
				transform: `@icons-pack/react-simple-icons/icons/{{member}}.cjs`,
			},
		},
	},
	async redirects() {
		return [
			{
				source: `/projects`,
				destination: `/portfolio`,
				permanent: true,
			},
		];
	},
};

module.exports = withSentryConfig(
	nextConfig,
	{
		org: `caleb-lovell`,
		project: `blogfolio`,
		silent: true,
		// A failed source map upload (e.g. an expired auth token) should not block a deploy
		errorHandler: error => console.warn(`Sentry: ${error.message}`),
	},
	{
		// Browser errors go through our own server, because ad blockers block requests to Sentry.
		// They also block `/monitoring`, the path that Sentry's documentation suggests.
		tunnelRoute: `/error-reports`,
		hideSourceMaps: true,
	}
);
