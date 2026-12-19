import { chromium, expect, type FullConfig } from "@playwright/test";
import path from "path";
import fs from "fs";
import HomePage from "../page-objects/moventai.home.page";

export default async function globalSetup(testInfo: any) {
  /**   const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  const envConfig = testInfo.project.use as any;
  const homePage = new HomePage(page);

  await homePage.loginToMoventAiApp(
    envConfig.baseURL,
    process.env.MOVE_USERNAME,
    process.env.MOVE_PASSWORD,
  );
  
  //3. validate the login sucessful or not
  await expect(page.getByRole("heading", { name: "Your account" })).toBeVisible();
  await expect(page.getByTestId("btn-logout")).toBeVisible();
  await page.context().storageState({ path: storageState as string });
  await browser.close();
*/
  console.log(`[INFO]: global Setup: Clean Up Allure-result...`);
  // Clear allure results files if present
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    //console.log(`[INFO]: Detecting local runs...`);
    const resultDir = path.resolve(process.cwd(), "allure-results");
    // console.log(`>>> resultDir: ${resultDir}`);

    if (fs.existsSync(resultDir)) {
      fs.rmSync(resultDir, { recursive: true, force: true });
      console.log(`[INFO]: clean Allure results for local run...`);
    }
  }
  console.log(`[INFO]: Completed the global setup...`);

  // All other one-off tasks go here...
  // impement storage state setup for login

  //set the login cookies global variable
  process.env.LOGIN_COOKIES = undefined;
}

//export default globalSetup;
