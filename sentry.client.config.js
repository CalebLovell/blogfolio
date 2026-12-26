import * as Sentry from '@sentry/nextjs';

import { sentryOptions } from './sentry.options';

Sentry.init({
	...sentryOptions,
	// Tells Sentry not to add the visitor's IP address
	beforeSend: event => ({ ...event, sdk: { ...event.sdk, settings: { infer_ip: `never` } } }),
});
