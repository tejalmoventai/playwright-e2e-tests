import { test, expect } from "@playwright/test";

test.beforeAll("Before All", async ({}, testInfo) => {
  testInfo.setTimeout(45_000);
});

test.beforeEach("Navigate to login page", async ({ page }) => {
    //1. Navigate to app
    await page.goto("https://moventai-sdet-practice-app.vercel.app/", { timeout: 60_000 });
    await expect(page.getByRole("heading")).toContainText("Welcome to the moventAI Practice App");
    await page.getByRole("main").getByRole("link", { name: "Log in" }).click();
    await expect(page.getByTestId("btn-submit")).toBeVisible();
  });

test.describe("Verify login functionality", async () => {
  

  test.only("Should login successfully", async ({ page }) => {
    // test.slow()
    // test.setTimeout(120_000)

    /**
     * 1. Just location element - Lazy
     * 2. Invalid locator on action method
     *      -> locator.fill: Test timeout of 30000ms exceeded
     * 3. Valid locator but invalid action
     *      -> Error: locator.check: Error: Not a checkbox or radio button
     * 4. Invalid locator on expect method
     * 
     * Locator: getByTestId('email')
    Expected: visible
    Timeout: 5000ms
    Error: element(s) not found
     */

    // let emailEle = page.getByTestId("email")
    // await emailEle.fill("qa.demo@moventai.com", {timeout: 5_000})
    await page.getByTestId("input-email").fill("qa.demo@moventai.com");
    await page.getByTestId("input-password").fill("Password1!");

    await page.getByTestId("btn-submit").click();

    //3. validate the login sucessful or not
    await expect(page).toHaveURL(/.*\/account/);
   // await expect.soft(page.getByRole("heading", { name: "my" })).toBeVisible();
    //await expect(emailEle).toBeVisible({timeout:5_000});
  });

  test("Should prevent login with wrong email or password", async ({ page }) => {
    //2. Fill the email and password
    await page.getByTestId("input-email").fill("qa");
    await page.getByTestId("input-password").fill("Password1!");
    await page.getByTestId("btn-submit").click();

    //3. validate the login unsucessful or not
    await expect(page.getByTestId("error-message")).toContainText("Invalid credentials");

    await page.getByRole("paragraph").getByRole("link", { name: "Register" }).click();
    await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
  });
});

test.describe("Verify login functionality", async () => {
    test("Should prevent login with wrong email or password", async ({ page }) => {
  });

  test("Should prevent login with wrong email or password", async ({ page }) => {
  });
})
