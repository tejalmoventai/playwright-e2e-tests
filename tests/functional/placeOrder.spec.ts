import { test, expect } from "@playwright/test";
import HomePage from "../page-objects/moventai.home.page";
import { log } from "../helper/logger";
import ProdOrder from "../page-objects/orderProd";

let envConfig: any = null;
let homePage: any = null;

test.describe("Validating the user successful Login ", async () => {
  test.beforeEach("Login User account", async ({ page }, testInfo) => {
    envConfig = testInfo.project.use as any;
    homePage = new HomePage(page);

    await homePage.loginToMoventAiApp(
      envConfig.baseURL,
      process.env.MOVE_USERNAME,
      process.env.MOVE_PASSWORD,
    );
    await expect(homePage.yourAccountHeading).toBeVisible();
    await expect(homePage.logoutBtn).toBeVisible();
  });

  test("Verify user Place e2e order succesfully", async ({ page }) => {
    const plcaeOrder = new ProdOrder(page);
    await log("info", "Placing Product order to buy it!");
    // await page.goto("/");
    await plcaeOrder.placeOrderE2e(
      "Test_Address",
      "TestUser",
      "City",
      "Maha",
      "111100",
      "India",
      "4242 2222 1111 0000",
      "12/28",
      "123",
    );
    
  });
});
