import { test, expect } from "@playwright/test";

test("@home page loads", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/.+/); // basic smoke; tighten later
    await page.pause()
});
