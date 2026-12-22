import { test, expect } from "@playwright/test";
import HomePage from "../page-objects/moventai.home.page";

let envConfig: any = null;
let homePage: any = null;

test.describe("Verify login functionality", async () => {
  test.beforeEach("Navigate to login page", async ({ page }, testInfo) => {
    envConfig = testInfo.project.use as any;
    homePage = new HomePage(page);
    //process.env.LOGIN_COOKIES = JSON.stringify(await page.context().cookies())
  });

  test("Should login successfully", async () => {
    await homePage.loginToMoventAIApp(
      envConfig.baseURL,
      process.env.USER_NAME!,
      process.env.PASSWORD!,
    );

    // validate the login sucessful or not
    await expect(homePage.yourAccountHeading).toBeVisible();
    await expect(homePage.logoutBtn).toBeVisible();
  });

  test("Should prevent login with wrong email or password", async () => {
    await homePage.loginToMoventAIApp(envConfig.baseURL, "qa", "pass");

    // validate the login unsucessful or not
    await expect(homePage.errorMessageLabel).toContainText("Invalid credentials");

    await homePage.registerLink.click();
    await expect(homePage.createYourAccountHeading).toBeVisible();
  });
});
