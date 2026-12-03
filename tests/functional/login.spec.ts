import { test, expect } from "@playwright/test";

test.describe("Verify login functionality", async () => {
  test.beforeEach("Navigate to login page", async ({ page }) => {
    //1. Navigate to app
    await page.goto("https://moventai-sdet-practice-app.vercel.app/");
    await expect(page.getByRole("heading")).toContainText("Welcome to the moventAI Practice App");
    await page.getByRole("main").getByRole("link", { name: "Log in" }).click();
    await expect(page.getByTestId("btn-submit")).toBeVisible();
  });

  test("Should login successfully", async ({ page }) => {
    //2. Fill the email and password
    await page.getByTestId("input-email").fill("qa.demo@moventai.com");
    await page.getByTestId("input-password").fill("Password1!");
    await page.getByTestId("btn-submit").click();

    //3. validate the login sucessful or not
    await expect(page.getByRole("heading", { name: "Your account" })).toBeVisible();
    await expect(page.getByTestId("btn-logout")).toBeVisible();
  });

  test("Should prevent login with wrong email or password", async ({ page }) => {
    //2. Fill the email and password
    await page.getByTestId("input-email").fill("qa");
    await page.getByTestId("input-password").fill("Password1!");
    await page.getByTestId("btn-submit").click();

    //3. validate the login unsucessful or not
    await expect(page.getByTestId("error-message")).toContainText("Invalid credentials");

    await page.getByRole('paragraph').getByRole('link', { name: 'Register' }).click();
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
  });
});
