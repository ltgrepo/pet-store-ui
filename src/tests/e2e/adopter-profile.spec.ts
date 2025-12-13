import { test, expect } from "@playwright/test";

test("saving adopter profile on pet detail shows saved indicator", async ({ page }) => {
    // create a pet
    await page.goto("/pets");
    await page.getByTestId("pets-add").click();
    await page.getByTestId("pet-name").fill("Luna");
    await page.getByTestId("pet-type").selectOption("cat");
    await page.getByTestId("pet-age").fill("3");
    await page.getByTestId("pet-submit").click();

    await Promise.all([
        page.waitForURL(/\/pets\/1$/),
        page.getByTestId("pet-open-1").click(),
    ]);

    await expect(page.getByTestId("pet-detail")).toBeVisible();
    // await expect(page.getByTestId("adopter-profile")).toBeVisible();

    // empty save -> errors
    await page.getByTestId("adopter-save").click();
    await expect(page.getByTestId("adopter-errors")).toBeVisible();
    await expect(page.getByTestId("adopter-saved")).toHaveCount(0);

    // valid save -> saved indicator
    await page.getByTestId("adopter-name").fill("Arthur");
    await page.getByTestId("adopter-lifestyle").fill("Active, remote worker");
    await page.getByTestId("adopter-home").fill("Apartment");

    await page.getByTestId("adopter-save").click();
    await expect(page.getByTestId("adopter-saved")).toBeVisible();
});
