import { test, expect } from "@playwright/test";

test("clicking pet-open-{id} navigates to /pets/{id} and shows detail testids", async ({ page }) => {
    await page.goto("/pets");

    // Create a pet
    await page.getByTestId("pets-add").click();
    await page.getByTestId("pet-name").fill("Luna");
    await page.getByTestId("pet-type").selectOption("cat");
    await page.getByTestId("pet-age").fill("3");
    await page.getByTestId("pet-submit").click();

    // Inventory assertions (on /pets)
    await expect(page.getByTestId("pets-list")).toBeVisible();
    await expect(page.getByTestId("pet-card-1")).toBeVisible();
    await expect(page.getByTestId("pet-open-1")).toBeVisible();

    // Navigate to detail (single click + URL sync)
    await Promise.all([
        page.waitForURL(/\/pets\/1$/),
        page.getByTestId("pet-open-1").click(),
    ]);

    // Detail page assertions (on /pets/1)
    await expect(page.getByTestId("pet-detail")).toBeVisible();
    console.log(await page.evaluate(() => localStorage.getItem("pets")));

    await expect(page.getByTestId("pet-detail-name")).toContainText("Luna");
    await expect(page.getByTestId("pet-detail-type")).toContainText("cat");
    await expect(page.getByTestId("pet-detail-age")).toContainText("3");

    const status = (await page.getByTestId("pet-detail-status").innerText())
        .trim()
        .toLowerCase();
    expect(["available", "adopted"]).toContain(status);
});

test("navigating to a missing pet shows not-found state", async ({ page }) => {
    await page.goto("/pets/999999");
    await expect(page.getByTestId("pet-not-found")).toBeVisible();
});
