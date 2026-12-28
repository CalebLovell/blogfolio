import { expect, test } from "@playwright/test";

test("the Personal menu opens, closes and works with a keyboard", async ({
	page,
	isMobile,
}) => {
	test.skip(isMobile, "Phones have one menu for everything");
	await page.goto("/");
	const button = page.getByRole("button", { name: "Personal" });
	const link = page.getByRole("link", { name: "Tech Stack" });

	await button.click();
	await expect(link).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(link).toBeHidden();
	await expect(button).toBeFocused();

	await button.click();
	// The empty edge of the page
	await page.mouse.click(10, 500);
	await expect(link).toBeHidden();

	await button.focus();
	await page.keyboard.press("Enter");
	await page.keyboard.press("Tab");
	await expect(link).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL("/personal/tech");
	await expect(link).toBeHidden();
});

test("the phone menu opens, closes and changes page", async ({
	page,
	isMobile,
}) => {
	test.skip(!isMobile, "Only phones have this menu");
	await page.goto("/");
	const open = page.getByRole("button", { name: "Open menu" });
	const menu = page.getByRole("dialog", { name: "Menu" });

	await open.click();
	await expect(menu).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(menu).toBeHidden();
	await expect(open).toBeFocused();

	await open.click();
	await menu.getByRole("button", { name: "Close menu" }).click();
	await expect(menu).toBeHidden();

	await open.click();
	// The page behind the menu
	await page.mouse.click(380, 500);
	await expect(menu).toBeHidden();

	await open.click();
	await menu.getByRole("link", { name: "Portfolio" }).click();
	await expect(page).toHaveURL("/portfolio");
	await expect(menu).toBeHidden();
	await expect(
		page.getByRole("heading", { name: "Portfolio", exact: true }),
	).toBeVisible();
});

test("a visitor can go from the home page to a post", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("link", { name: /Latamap Went Viral/ }).click();
	await expect(
		page.getByRole("heading", { name: "Latamap Went Viral on Twitter" }),
	).toBeVisible();
	await expect(page.getByRole("link", { name: "View Source" })).toBeVisible();
});

test("a missing page leads back home", async ({ page }) => {
	await page.goto("/not-a-page");
	await expect(
		page.getByRole("heading", { name: "Page not found." }),
	).toBeVisible();
	await page.getByRole("link", { name: "Go home" }).click();
	await expect(page).toHaveURL("/");
});

test("old addresses still work", async ({ page }) => {
	await page.goto("/projects");
	await expect(page).toHaveURL("/portfolio");
});
