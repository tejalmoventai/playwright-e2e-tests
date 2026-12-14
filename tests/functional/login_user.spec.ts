import { test, expect } from "@playwright/test";

test.describe("Login user", () => {
  test.beforeEach(async ({ page }, testInfo) => {
   
    await page.goto('/account');

    // await page.getByTestId("input-email").fill(process.env.MOVE_USERNAME);
  });

  test.only("Login user with correct credentials", async ({ page }) => {
    // await page.getByTestId("input-password").fill(process.env.MOVE_PASSWORD);
    // await page.getByTestId("btn-submit").click();
    page.getByTestId("btn-logout").visible();
    // Validate user successful login
    await expect(page.getByRole("heading", { name: "Your account" })).toHaveText(/Your account/);
    await expect(page.getByTestId("account-name")).toHaveText("test");
  });

  test("Login user with Incorrect cred", async ({ page }) => {
    await page.getByTestId("input-password").fill("test");
    await page.getByTestId("btn-submit").click();

    // Validate user un-logged and error message
    await expect(page.getByTestId("error-message")).toHaveText("Invalid credentials");
  });
});
