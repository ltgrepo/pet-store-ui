import { test, expect } from "@playwright/test";

test("add pet flow creates pet-card-1", async ({ page }) => {
    await page.goto("/pets");

    await expect(page.getByTestId("pets-empty")).toBeVisible();

    await page.getByTestId("pets-add").click();
    await expect(page.getByTestId("pet-form")).toBeVisible();

    await page.getByTestId("pet-name").fill("Luna");
    await page.getByTestId("pet-type").selectOption("cat");
    await page.getByTestId("pet-age").fill("3");

    await page.getByTestId("pet-submit").click();

    await expect(page.getByTestId("pets-list")).toBeVisible();
    const card = page.getByTestId("pet-card-1");
    await expect(card).toBeVisible();
    // await page.pause()
    await expect(card).toContainText("Luna");
    await expect(card).toContainText("cat");
    await expect(card).toContainText("3");
});
