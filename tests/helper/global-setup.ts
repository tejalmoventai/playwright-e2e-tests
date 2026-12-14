import { expect, chromium, type FullConfig } from "@playwright/test";
import path from "path";
import fs from "fs";

export default async function globalSetup(config: FullConfig) {
  // Delete allure result
  console.log("[INFO]: Starting the global setup...");
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    const resultDir = path.resolve(process.cwd(), "allure-results");
    console.log(`>>>>> Result directory: ${resultDir}`);

    if (fs.existsSync(resultDir)) {
      fs.rmSync(resultDir, { recursive: true, force: true });
    }
  }
  console.log("[INFO]: Completed global setup...");

  const { baseURL, storageState } = config.projects[0].use;  // access the url and storage State from 'playwright.config'
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await browser.newPage();
  try {
    await context.tracing.start({ screenshots: true, snapshots: true });

    await page.goto(baseURL!);

    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "Log in" })
      .click();
    await page.getByTestId("input-email").fill(process.env.MOVE_USERNAME);
    await page.getByTestId("input-password").fill(process.env.MOVE_PASSWORD);
    await page.getByTestId("btn-submit").click();
    await expect(page.getByRole("heading", { name: "Your account" })).toHaveText("Your account");
    await page.context().storageState({ path: storageState as string });
    await context.tracing.stop({
      path: "./test-results/setup-trace.zip",
    });
    await browser.close();
  } catch (error) {
    await context.tracing.stop({
      path: "./test-results/failed-setup-trace.zip",
    });
    await browser.close();
    throw error;
  }

    //set the login cookies global variable
  //process.env.LOGIN_COOKIES = undefined
}


