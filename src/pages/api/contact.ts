import * as Sentry from "@sentry/nextjs";
import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer, { type SendMailOptions } from "nodemailer";
import { z } from "zod";

// The longest name, email and message match the limits in the form
const schema = z.object({
	name: z.string().trim().min(1).max(100),
	email: z.email().max(100),
	message: z.string().trim().min(1).max(2000),
	prompt: z.string().min(1).max(200),
	// Hidden from people, so only bots fill it in
	website: z.string().optional(),
});

const escapeHtml = (text: string) =>
	text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	if (req.method !== "POST") {
		res.setHeader("Allow", "POST");
		return res.status(405).send({ error: "Method not allowed" });
	}

	const result = schema.safeParse(req.body);
	if (!result.success) {
		return res
			.status(400)
			.send({
				error: "Please fill in your name, a valid email address and a message.",
			});
	}

	const { name, email, message, prompt, website } = result.data;

	// Answers as if it worked, so that the bot doesn't try again
	if (website) return res.status(200).send({ message: "Sent" });

	try {
		const transport = nodemailer.createTransport({
			service: "gmail",
			auth: {
				user: process.env.MY_EMAIL,
				pass: process.env.MY_PASSWORD,
			},
		});

		const mail: SendMailOptions = {
			replyTo: email,
			from: "caleblovell1@gmail.com",
			to: "caleblovell1@gmail.com",
			subject: `Message From ${name}`,
			text: `From: ${name}\nEmail: ${email}\nPrompt: ${prompt}\n\n${message}`,
			html: `<div><p>From: ${escapeHtml(name)}</p><p>Email: ${escapeHtml(email)}</p><p><b>Prompt: ${escapeHtml(
				prompt,
			)}</b></p><p style="white-space: pre-wrap">${escapeHtml(message)}</p></div>`,
		};

		await transport.sendMail(mail);
		return res.status(200).send({ message: "Sent" });
	} catch (error) {
		Sentry.captureException(error);
		return res
			.status(500)
			.send({
				error: "Sorry, your message could not be sent. Please try again later.",
			});
	}
}
