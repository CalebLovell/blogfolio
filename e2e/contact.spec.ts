import { expect, type Page, test } from "@playwright/test";

// Every message is caught in the browser, so no email is ever sent
const answerWith = async (page: Page, status: number, body: object) => {
	const messages: unknown[] = [];
	await page.route("**/api/contact", (route) => {
		messages.push(route.request().postDataJSON());
		return route.fulfill({ status, json: body });
	});
	return messages;
};

const fillIn = async (page: Page) => {
	await page.getByLabel("Name").fill("Ana");
	await page.getByLabel("Email").fill("ana@example.com");
	await page.getByLabel("Message", { exact: true }).fill("Hello");
};

test("a message can be sent", async ({ page }) => {
	const messages = await answerWith(page, 200, { message: "Sent" });
	await page.goto("/contact");
	await page.getByRole("button", { name: "Work With Me" }).click();
	await page.getByText("I have a project idea for you").click();
	await fillIn(page);
	await page.getByRole("button", { name: "Submit" }).click();

	await expect(page.getByText(/Email Sent!/)).toBeVisible();
	expect(messages).toEqual([
		{
			name: "Ana",
			email: "ana@example.com",
			message: "Hello",
			prompt: "I have a project idea for you",
			website: "",
		},
	]);
	await expect(page.getByLabel("Message", { exact: true })).toHaveValue("");

	await page.getByRole("button", { name: "Dismiss" }).click();
	await expect(page.getByText(/Email Sent!/)).toBeHidden();
});

test("a failed message says so and keeps what was written", async ({
	page,
}) => {
	await answerWith(page, 500, { error: "Sorry, that didn't work." });
	await page.goto("/contact");
	await fillIn(page);
	await page.getByRole("button", { name: "Submit" }).click();
	await expect(page.getByText("Sorry, that didn't work.")).toBeVisible();
	await expect(page.getByLabel("Message", { exact: true })).toHaveValue(
		"Hello",
	);
});

test("an unfinished message isn't sent", async ({ page }) => {
	const messages = await answerWith(page, 200, {});
	await page.goto("/contact");
	await page.getByLabel("Name").fill("Ana");
	await page.getByRole("button", { name: "Submit" }).click();
	await expect(page.getByLabel("Email")).toBeFocused();
	expect(messages).toEqual([]);
});

test("the prompt can be chosen with the keyboard", async ({ page }) => {
	await page.goto("/contact");
	const [first, second] = await page.getByRole("radio").all();
	await expect(first).toBeChecked();
	await first.focus();
	await page.keyboard.press("ArrowDown");
	await expect(second).toBeChecked();
});

test("the server refuses incomplete messages and ignores bots", async ({
	request,
}) => {
	expect((await request.get("/api/contact")).status()).toBe(405);
	expect((await request.post("/api/contact", { data: {} })).status()).toBe(400);
	const fromBot = await request.post("/api/contact", {
		data: {
			name: "Bot",
			email: "bot@example.com",
			message: "Buy this",
			prompt: "Other",
			website: "https://spam.example",
		},
	});
	expect(fromBot.status()).toBe(200);
});
