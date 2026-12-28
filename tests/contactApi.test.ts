import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";
import handler from "pages/api/contact";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@sentry/nextjs", () => ({ captureException: vi.fn() }));

const valid = {
	name: "Ana",
	email: "ana@example.com",
	message: "Hello",
	prompt: "Other",
};
const sendMail = vi.fn();

const send = async (body: unknown, method = "POST") => {
	const res = {
		setHeader: vi.fn(),
		status: vi.fn((_status: number) => res),
		send: vi.fn((_body: { error?: string }) => res),
	};
	await handler(
		{ method, body } as NextApiRequest,
		res as unknown as NextApiResponse,
	);
	return {
		status: res.status.mock.calls[0][0],
		body: res.send.mock.calls[0][0],
	};
};

beforeEach(() => {
	sendMail
		.mockReset()
		.mockResolvedValue({ envelope: { to: ["private@example.com"] } });
	vi.spyOn(nodemailer, "createTransport").mockReturnValue({
		sendMail,
	} as unknown as ReturnType<typeof nodemailer.createTransport>);
});

describe("contact API", () => {
	it("sends a message that can be replied to", async () => {
		const { status, body } = await send(valid);
		expect(status).toBe(200);
		expect(sendMail.mock.calls[0][0]).toMatchObject({
			replyTo: "ana@example.com",
			subject: "Message From Ana",
		});
		// The mail server's answer stays private
		expect(JSON.stringify(body)).not.toContain("private@example.com");
	});

	it("shows HTML in a message as text", async () => {
		await send({
			...valid,
			message: `<a href="https://bad.example">Click</a>`,
		});
		expect(sendMail.mock.calls[0][0].html).toContain(
			"&lt;a href=&quot;https://bad.example&quot;&gt;",
		);
	});

	it.each([
		["a missing message", { ...valid, message: " " }],
		["a wrong email address", { ...valid, email: "ana" }],
		["a very long message", { ...valid, message: "a".repeat(2001) }],
		["no data", undefined],
	])("refuses %s", async (_, body) => {
		expect((await send(body)).status).toBe(400);
		expect(sendMail).not.toHaveBeenCalled();
	});

	it("drops messages from bots that fill in the hidden field", async () => {
		expect(
			(await send({ ...valid, website: "https://spam.example" })).status,
		).toBe(200);
		expect(sendMail).not.toHaveBeenCalled();
	});

	it("only accepts POST", async () => {
		expect((await send(undefined, "GET")).status).toBe(405);
	});

	it("says so when the message could not be sent", async () => {
		sendMail.mockRejectedValue(new Error("wrong password"));
		const { status, body } = await send(valid);
		expect(status).toBe(500);
		expect(body.error).not.toContain("password");
	});
});
