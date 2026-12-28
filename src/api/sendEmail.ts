import { useMutation } from "@tanstack/react-query";
import { useToasts } from "@utils/toasts";
import { usePlausible } from "next-plausible";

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
	const plausible = usePlausible();
	const addToast = useToasts((state) => state.addToast);
	return useMutation({
		mutationFn: sendEmail,
		onError: (error) => addToast(error.message, "error"),
		onSuccess: () => {
			// Matches the goal in Plausible's settings for caleblovell.com
			plausible("Contact Message Sent");
			addToast(
				`Email Sent! Thanks for reaching out. I'll respond as soon as possible!`,
				"success",
			);
		},
	});
};
