import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "@utils/sentry";

export const register = () => {
	Sentry.init({
		...sentryOptions,
		integrations: [Sentry.serveTunnelIntegration()],
	});
};

export const onRequestError = Sentry.captureRequestError;
