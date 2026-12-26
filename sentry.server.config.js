import * as Sentry from '@sentry/nextjs';

import { sentryOptions } from './sentry.options';

Sentry.init({
	...sentryOptions,
	// Left out because they include what people write in the contact form, and their IP address
	integrations: [new Sentry.Integrations.RequestData({ include: { data: false, cookies: false, headers: false } })],
});
