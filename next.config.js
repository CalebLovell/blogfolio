const { withSentryConfig } = require("@sentry/nextjs/config");

const securityHeaders = {
	// Nobody else may show the site inside their own page, which stops tricks that hide it behind other buttons.
	// Scripts aren't restricted, because analytics and blog posts load their own
	"Content-Security-Policy":
		"frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
	"X-Content-Type-Options": "nosniff",
	"Referrer-Policy": "strict-origin-when-cross-origin",
	"Permissions-Policy":
		"browsing-topics=(), camera=(), geolocation=(), microphone=()",
};

const nextConfig = {
	poweredByHeader: false,
	env: { NEXT_PUBLIC_VERCEL_ENV: process.env.VERCEL_ENV ?? "" },
	headers: async () => [
		{
			source: "/:path*",
			headers: Object.entries(securityHeaders).map(([key, value]) => ({
				key,
				value,
			})),
		},
	],
	rewrites: async () => [
		{ source: "/.well-known/security.txt", destination: "/api/security-txt" },
	],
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
	// Only errors are sent, so the rest of Sentry would slow pages down for nothing
	bundleSizeOptimizations: {
		excludeDebugStatements: true,
		excludeTracing: { client: true },
	},
	// A failed source map upload (e.g. an expired auth token) should not block a deploy
	errorHandler: (error) => console.warn(`Sentry: ${error.message}`),
});
