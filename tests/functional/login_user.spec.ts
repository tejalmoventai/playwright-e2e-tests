import { test, expect } from "@playwright/test";

test.describe("Login user", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://moventai-sdet-practice-app.vercel.app/");
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Log in" })
      .click();
    await page.getByTestId("input-email").click();
    await page.getByTestId("input-email").fill("abc123@gmail.com");
  });

  test("Login user with correct credentials", async ({ page }) => {
    await page.getByTestId("input-password").fill("Test@123");
    await page.getByTestId("btn-submit").click();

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
