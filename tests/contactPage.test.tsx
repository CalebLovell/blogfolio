// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "pages/contact";
import type { ReactNode } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const mutate = vi.hoisted(() => vi.fn());
vi.mock("api/sendEmail", () => ({
	useSendEmail: () => ({ mutate, isPending: false }),
}));
vi.mock("@components/PageWrapper", () => ({
	PageWrapper: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

beforeEach(() => {
	mutate.mockReset();
});
afterEach(cleanup);

const fillInAndSubmit = async () => {
	await userEvent.type(screen.getByLabelText("Name"), "Ana");
	await userEvent.type(screen.getByLabelText("Email"), "ana@example.com");
	await userEvent.type(screen.getByLabelText("Message"), "Hello");
	await userEvent.click(screen.getByRole("button", { name: "Submit" }));
};

it("can be sent without choosing a prompt", async () => {
	render(<Contact />);
	await fillInAndSubmit();
	expect(mutate.mock.calls[0][0]).toMatchObject({
		name: "Ana",
		prompt: `Tell me about the project you're working on`,
	});
});

it("sends a prompt from the list that is showing", async () => {
	render(<Contact />);
	await userEvent.click(screen.getByRole("button", { name: "Work With Me" }));
	await fillInAndSubmit();
	expect(mutate.mock.calls[0][0].prompt).toBe(`I'd like to work with you`);
});
