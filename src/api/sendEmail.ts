import { useMutation } from "@tanstack/react-query";
import { trackEvent } from "@utils/analytics";
import { useToasts } from "@utils/toasts";

export interface EmailData {
	name: string;
	email: string;
	prompt: string;
	message: string;
	website?: string;
}

const sendEmail = async (emailData: EmailData) => {
	const response = await fetch("/api/contact", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(emailData),
	});
	if (!response.ok) {
		// The answer isn't JSON if the request never reached our code
		const body = await response.json().catch(() => null);
		throw new Error(
			body?.error ||
				"Sorry, your message could not be sent. Please try again later.",
		);
	}
};

export const useSendEmail = () => {
	const addToast = useToasts((state) => state.addToast);
	return useMutation({
		mutationFn: sendEmail,
		onError: (error) => addToast(error.message, "error"),
		onSuccess: () => {
			trackEvent("Contact Message Sent");
			addToast(
				`Email Sent! Thanks for reaching out. I'll respond as soon as possible!`,
				"success",
			);
		},
	});
};
