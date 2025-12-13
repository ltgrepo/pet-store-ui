import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
        // Runs on every navigation, so guard it.
        if (sessionStorage.getItem("__pets_cleared") !== "1") {
            localStorage.clear();
            sessionStorage.setItem("__pets_cleared", "1");
        }
    });
});


test("adopt on detail reflects on inventory card", async ({ page }) => {
    await page.goto("/pets");

    // create pet
    await page.getByTestId("pets-add").click();
    await page.getByTestId("pet-name").fill("Luna");
    await page.getByTestId("pet-type").selectOption("cat");
    await page.getByTestId("pet-age").fill("3");
    await page.getByTestId("pet-submit").click();

    // go to detail
    await Promise.all([
        page.waitForURL(/\/pets\/1$/),
        page.getByTestId("pet-open-1").click(),
    ]);

    await expect(page.getByTestId("pet-detail")).toBeVisible();

    // adopt
    await page.getByTestId("pet-adopt").click();
    await expect(page.getByTestId("pet-detail-status")).toHaveText("adopted");
    await expect(page.getByTestId("pet-adopted-banner")).toBeVisible();
    await expect(page.getByTestId("pet-adopt")).toBeDisabled();

    // back to inventory
    await page.goto("/pets");
    await expect(page.getByTestId("pets-list")).toBeVisible();
    await expect(page.getByTestId("pet-status-1")).toHaveText("adopted");
});
