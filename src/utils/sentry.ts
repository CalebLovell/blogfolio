// Shared by the browser (instrumentation-client.ts) and the server (instrumentation.ts)
export const sentryOptions = {
	dsn: `https://41ceed748d694845b676d7be79d5feee@o749062.ingest.sentry.io/6340674`,
	enabled: process.env.NODE_ENV === `production`,
	// Only what is needed to fix an error, and not who ran into it or what they wrote in the contact form. Sentry collects all of these by default.
	dataCollection: {
		userInfo: false,
		cookies: false,
		httpHeaders: { request: { allow: [`user-agent`] }, response: false },
		httpBodies: [],
		urlQueryParams: false,
		databaseQueryData: false,
		stackFrameVariables: false,
	},
};
