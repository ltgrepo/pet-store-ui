import { test, expect } from "@playwright/test";

test("pets empty state loads and Add Pet opens form", async ({ page }) => {
    await page.goto("/pets");
    console.log("URL:", page.url());
    await page.screenshot({ path: "test-results/debug-pets.png", fullPage: true });


    await expect(page.getByTestId("pets-empty")).toBeVisible();
    await expect(page.getByTestId("pets-empty-text")).toBeVisible();
    await expect(page.getByTestId("pets-add")).toBeVisible();

    // No pet cards
    await expect(page.locator('[data-testid^="pet-card-"]')).toHaveCount(0);

    await page.getByTestId("pets-add").click();
    await expect(page.getByTestId("pet-form")).toBeVisible();
});
