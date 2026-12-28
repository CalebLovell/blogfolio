// Shared by the browser (instrumentation-client.ts) and the server (instrumentation.ts)
export const sentryOptions = {
	dsn: "https://41ceed748d694845b676d7be79d5feee@o749062.ingest.sentry.io/6340674",
	// Only on Vercel, so that tests of a finished build stay out of the error reports
	enabled: !!process.env.NEXT_PUBLIC_VERCEL_ENV,
	// Only what is needed to fix an error, and not who ran into it or what they wrote in the contact form. Sentry collects all of these by default.
	dataCollection: {
		userInfo: false,
		cookies: false,
		httpHeaders: { request: { allow: ["user-agent"] }, response: false },
		httpBodies: [],
		urlQueryParams: false,
		databaseQueryData: false,
		stackFrameVariables: false,
	},
};
