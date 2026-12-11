import { test, expect } from "@playwright/test";
import 'dotenv/config';

test.describe("Login user", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/account");

    // await page.getByTestId("input-email").fill(process.env.MOVE_USERNAME);
  });

  test.only("Login user with correct credentials", async ({ page }) => {
    // await page.getByTestId("input-password").fill(process.env.MOVE_PASSWORD);
    // await page.getByTestId("btn-submit").click();

    // Validate user successful login
    await expect(page.getByRole("heading", { name: "Your account" })).toHaveText("Your account");
    await expect(page.getByTestId("account-name")).toHaveText("test");
  });

  test("Login user with Incorrect cred", async ({ page }) => {
    await page.getByTestId("input-password").fill("test");
    await page.getByTestId("btn-submit").click();

    // Validate user un-logged and error message
    await expect(page.getByTestId("error-message")).toHaveText("Invalid credentials");
  });
});
