import { expect, test } from "@playwright/test";

test.describe("Blackjack Game E2E", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/");
	});

	test("should load the game page", async ({ page }) => {
		await expect(page.locator("h1")).toContainText("Blackjack");
	});

	test("should display player and dealer sections", async ({ page }) => {
		// Player section should exist
		await expect(page.locator("h2:has-text('You')")).toBeVisible();

		// Dealer section should exist
		await expect(page.locator("h2:has-text('Dealer')")).toBeVisible();
	});

	test("should show player score", async ({ page }) => {
		const scoreText = page.locator("h2:has-text('You')");
		await expect(scoreText).toContainText(/\(\d+\)/);
	});

	test("should have Hit button", async ({ page }) => {
		const hitButton = page.locator("button:has-text('Hit')");
		await expect(hitButton).toBeVisible();
		await expect(hitButton).toBeEnabled();
	});

	test("should have Stand button", async ({ page }) => {
		const standButton = page.locator("button:has-text('Stand')");
		await expect(standButton).toBeVisible();
		await expect(standButton).toBeEnabled();
	});

	test("should have New Game button", async ({ page }) => {
		const newGameButton = page.locator("button:has-text('New Game')");
		await expect(newGameButton).toBeVisible();
		await expect(newGameButton).toBeEnabled();
	});

	test("should show debug info", async ({ page }) => {
		await expect(page.locator("text=/Cards in deck: \\d+/")).toBeVisible();
		await expect(
			page.locator("text=/Turn: (player_turn|dealer_turn|game_over)/"),
		).toBeVisible();
	});

	test("should have proper button layout", async ({ page }) => {
		// All three buttons should be present
		await expect(page.locator("button:has-text('Hit')")).toBeVisible();
		await expect(page.locator("button:has-text('Stand')")).toBeVisible();
		await expect(page.locator("button:has-text('New Game')")).toBeVisible();
	});

	test("should have dealer and player card areas", async ({ page }) => {
		// Check that dealer and player sections have card containers
		const dealerSection = page.locator("h2:has-text('Dealer')").locator("..");
		const playerSection = page.locator("h2:has-text('You')").locator("..");

		await expect(dealerSection).toBeVisible();
		await expect(playerSection).toBeVisible();
	});

	test("New Game button should be clickable", async ({ page }) => {
		const newGameButton = page.locator("button:has-text('New Game')");

		// Click New Game
		await newGameButton.click();

		// Verify page still shows correct structure
		await expect(page.locator("h1")).toContainText("Blackjack");
		await expect(page.locator("h2:has-text('You')")).toBeVisible();
		await expect(page.locator("h2:has-text('Dealer')")).toBeVisible();
	});

	test("should show card areas with flex layout", async ({ page }) => {
		// Check that dealer and player card display areas exist (flex containers for cards)
		const dealerCardArea = page
			.locator("h2:has-text('Dealer')")
			.locator("..")
			.locator("div.flex.gap-2")
			.first();
		const playerCardArea = page
			.locator("h2:has-text('You')")
			.locator("..")
			.locator("div.flex.gap-2")
			.first();

		await expect(dealerCardArea).toBeVisible();
		await expect(playerCardArea).toBeVisible();
	});
});
