import { test, expect } from "@playwright/test";
import HomePage from "../page-objects/moventai.home.page";
import { log } from "../helper/logger";

let envConfig: any = null;
let homePage: any = null;

test.describe("Validating the user successful Login ", async () => {
  test.beforeEach("Login User account", async ({ page }, testInfo) => {
    envConfig = testInfo.project.use as any;
    homePage = new HomePage(page);
  });

  test("POM: Login with valid cred and reached to Home page", async () => {
    await homePage.loginToMoventAiApp(
      envConfig.baseURL,
      process.env.MOVE_USERNAME,
      process.env.MOVE_PASSWORD,
    );

    await expect(homePage.yourAccountHeading).toBeVisible();
    await expect(homePage.logoutBtn).toBeVisible();
  });

  test("POM: Login with wrong cred and erro message", async () => {
    await homePage.loginToMoventAiApp(envConfig.baseURL, "newUser", "wrongPassword");

    await expect(homePage.errorMsgLable).toContainText("Invalid credentials");
    await homePage.registerLink.click();
    await expect(homePage.createAccountHeading).toBeVisible();
  });
});
