declare global {
	interface Window {
		// Missing until the Plausible script loads, and when an ad blocker blocks it
		plausible?: (event: string) => void;
	}
}

type AnalyticsEvent = "Contact Message Sent";

// Counts an event in Plausible. The names match the goals in Plausible's settings for caleblovell.com, and no personal details are sent.
export const trackEvent = (name: AnalyticsEvent) => window.plausible?.(name);
