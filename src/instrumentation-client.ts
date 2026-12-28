import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "@utils/sentry";

// Sent through our own server, because ad blockers block requests to Sentry
Sentry.init({ ...sentryOptions, tunnel: true });
