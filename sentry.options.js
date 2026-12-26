// Shared by the browser (sentry.client.config.js) and the server (sentry.server.config.js)
export const sentryOptions = {
	dsn: `https://41ceed748d694845b676d7be79d5feee@o749062.ingest.sentry.io/6340674`,
	enabled: process.env.NODE_ENV === `production`,
};
